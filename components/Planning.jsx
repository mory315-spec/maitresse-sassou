'use client';

import { useRef, useState, useTransition } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ouvrirCreneaux, placerEnfant, libererCreneau, supprimerCreneau, recreerZoom, ajouterEleve,
  creerCreneauA, deplacerCreneau, enregistrerZoomLien,
} from '@/app/admin/actions';

// Grille au quart d'heure : de DEBUT h à FIN h, une ligne = 15 min
const DEBUT = 7, FIN = 21, PAS = 15, H_LIGNE = 24, DUREE = 45;
const NB = ((FIN - DEBUT) * 60) / PAS;
const heureDe = (i) => { const m = DEBUT * 60 + i * PAS; return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; };
const joli = (hhmm) => hhmm.replace(':', 'h');

export default function Planning({ colonnes, enfants, fuseau, semainePrecedente, semaineSuivante, titreSemaine }) {
  const router = useRouter();
  const [eleveChoisi, setEleveChoisi] = useState(null);
  const [coursChoisi, setCoursChoisi] = useState(null); // créneau sélectionné pour être déplacé au clic
  const [message, setMessage] = useState('');
  const [enCours, demarrer] = useTransition();
  const [formOuvert, setFormOuvert] = useState(false);
  const [jourMobile, setJourMobile] = useState(colonnes[0]?.jour);
  const [mode, setMode] = useState('cours'); // ce que crée un clic sur une heure vide
  const [apercu, setApercu] = useState(null); // { jour, i } : où le cours va se poser pendant le glisser
  const glisse = useRef({ decalage: 0, id: null }); // élève glissé depuis la liste
  const [deplace, setDeplace] = useState(null); // { id, jour, i, bouge } : cours déplacé au pointeur
  const pointeur = useRef(null); // { x, y, cols, attrape }
  const grille = useRef(null);
  const [eleveGlisse, setEleveGlisse] = useState(null); // { id, prenom, x, y, bouge } : prénom glissé au pointeur
  const eleveP = useRef(null);

  const tous = colonnes.flatMap((c) => c.creneaux);
  const reserves = tous.filter((c) => c.statut === 'reserve').length;
  const choisi = tous.find((c) => c.id === coursChoisi);
  const colonneMobile = colonnes.find((c) => c.jour === jourMobile) ?? colonnes[0];

  function lancer(action, args, succes) {
    setMessage('');
    demarrer(async () => {
      try {
        const r = await action(args);
        setMessage(r?.ok ? `${succes ?? ''}${r.avertissement ?? ''}` : r?.erreur ?? 'Une erreur est survenue.');
        if (r?.creneauId) setCoursChoisi(r.creneauId);
        if (r?.ok || r?.creneauId) router.refresh();
      } catch (e) { setMessage(e.message); }
    });
  }

  // Dépôt ou clic sur un quart d'heure vide
  function surQuart(jour, i, donnee) {
    const heure = heureDe(i);
    const v = donnee ?? (coursChoisi ? `c:${coursChoisi}` : eleveChoisi ? `e:${eleveChoisi}` : '');
    setEleveChoisi(null); setCoursChoisi(null);
    if (v.startsWith('c:')) return lancer(deplacerCreneau, { creneauId: v.slice(2), jour, heure }, `Cours déplacé à ${joli(heure)}.`);
    if (v.startsWith('e:')) return lancer(creerCreneauA, { jour, heure, enfantId: v.slice(2) }, 'Séance réservée et lien Zoom créé.');
    lancer(creerCreneauA, { jour, heure, type: mode }, mode === 'decouverte' ? `Appel découverte ouvert à ${joli(heure)}.` : `Créneau libre ouvert à ${joli(heure)}.`);
  }

  // Quart d'heure visé = position du HAUT du cours (souris moins l'endroit où on l'a attrapé)
  function quartVise(ev) {
    const r = ev.currentTarget.getBoundingClientRect();
    const y = ev.clientY - r.top - glisse.current.decalage;
    return Math.max(0, Math.min(NB - DUREE / PAS, Math.round(y / H_LIGNE)));
  }
  function libreA(jour, i) {
    const debut = DEBUT * 60 + i * PAS;
    return !colonnes.find((c) => c.jour === jour).creneaux.some((c) => c.id !== glisse.current.id
      && c.minutes < debut + DUREE && debut < c.minutes + c.duree);
  }
  function finGlisse() { glisse.current = { decalage: 0, id: null }; setApercu(null); }
  function librePour(jour, i, sauf, duree = DUREE) {
    const debut = DEBUT * 60 + i * PAS;
    return !colonnes.find((c) => c.jour === jour).creneaux.some((c) => c.id !== sauf
      && c.minutes < debut + duree && debut < c.minutes + c.duree);
  }

  // Déplacement d'un cours à la souris ou au doigt : il suit le pointeur, se cale sur les quarts d'heure
  // et affiche ses nouvelles heures en direct.
  function pointeurBas(ev, c, jour) {
    if (ev.button !== 0 && ev.pointerType === 'mouse') return;
    const cols = [...grille.current.querySelectorAll('[data-col]')].map((el) => {
      const r = el.getBoundingClientRect();
      return { jour: el.dataset.col, left: r.left, right: r.right, top: r.top };
    });
    pointeur.current = { x: ev.clientX, y: ev.clientY, cols, attrape: ev.clientY - ev.currentTarget.getBoundingClientRect().top, depart: jour };
    ev.currentTarget.setPointerCapture(ev.pointerId);
    setDeplace({ id: c.id, jour, i: (c.minutes - DEBUT * 60) / PAS, duree: c.duree, bouge: false });
  }
  function pointeurBouge(ev) {
    const P = pointeur.current;
    if (!P || !deplace) return;
    if (!deplace.bouge && Math.abs(ev.clientX - P.x) + Math.abs(ev.clientY - P.y) < 5) return;
    const col = P.cols.reduce((m, k) => {
      const d = ev.clientX < k.left ? k.left - ev.clientX : ev.clientX > k.right ? ev.clientX - k.right : 0;
      return !m || d < m.d ? { k, d } : m;
    }, null).k;
    const i = Math.max(0, Math.min(NB - deplace.duree / PAS, Math.round((ev.clientY - col.top - P.attrape) / H_LIGNE)));
    if (!deplace.bouge || deplace.jour !== col.jour || deplace.i !== i) setDeplace({ ...deplace, jour: col.jour, i, bouge: true });
  }
  function pointeurHaut(c) {
    const d = deplace;
    pointeur.current = null;
    setDeplace(null);
    if (!d) return;
    if (!d.bouge) return surCours(c);
    if (!librePour(d.jour, d.i, c.id, c.duree)) return setMessage('Ce quart d\'heure chevauche un autre créneau.');
    const depart = c.minutes === DEBUT * 60 + d.i * PAS && colonnes.find((k) => k.creneaux.some((x) => x.id === c.id))?.jour === d.jour;
    if (!depart) lancer(deplacerCreneau, { creneauId: c.id, jour: d.jour, heure: heureDe(d.i) }, `Cours déplacé à ${joli(heureDe(d.i))}.`);
  }

  // Dépôt d'un élève sur un créneau libre existant
  function surCours(c, donnee) {
    const v = donnee ?? (eleveChoisi ? `e:${eleveChoisi}` : '');
    if (v.startsWith('e:') && c.statut === 'libre' && c.type !== 'decouverte') {
      setEleveChoisi(null);
      return lancer(placerEnfant, { creneauId: c.id, enfantId: v.slice(2) }, 'Séance réservée et lien Zoom créé.');
    }
    if (!donnee) setCoursChoisi(coursChoisi === c.id ? null : c.id);
  }

  // Glisser un prénom de la liste vers la grille, à la souris ou au doigt (tous navigateurs)
  function colonneSous(x, y) {
    for (const el of grille.current?.querySelectorAll('[data-col]') ?? []) {
      const r = el.getBoundingClientRect();
      if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) return { jour: el.dataset.col, top: r.top };
    }
    return null;
  }
  function eleveBas(ev, e) {
    if (ev.button !== 0 && ev.pointerType === 'mouse') return;
    ev.currentTarget.setPointerCapture(ev.pointerId);
    eleveP.current = { id: e.id, x: ev.clientX, y: ev.clientY };
    setEleveGlisse({ id: e.id, prenom: e.prenom, x: ev.clientX, y: ev.clientY, bouge: false });
  }
  function eleveBouge(ev) {
    const P = eleveP.current;
    if (!P) return;
    if (!eleveGlisse?.bouge && Math.abs(ev.clientX - P.x) + Math.abs(ev.clientY - P.y) < 5) return;
    setEleveGlisse((g) => g && { ...g, x: ev.clientX, y: ev.clientY, bouge: true });
    const col = colonneSous(ev.clientX, ev.clientY);
    if (!col) return setApercu(null);
    const i = Math.max(0, Math.min(NB - DUREE / PAS, Math.round((ev.clientY - col.top - H_LIGNE / 2) / H_LIGNE)));
    if (apercu?.jour !== col.jour || apercu?.i !== i) setApercu({ jour: col.jour, i });
  }
  function eleveHaut(ev, e) {
    const g = eleveGlisse;
    eleveP.current = null; setEleveGlisse(null); setApercu(null);
    if (!g?.bouge) { setCoursChoisi(null); setEleveChoisi(eleveChoisi === e.id ? null : e.id); return; }
    const col = colonneSous(ev.clientX, ev.clientY);
    if (!col) return;
    const minute = DEBUT * 60 + ((ev.clientY - col.top) / H_LIGNE) * PAS;
    const sous = colonnes.find((c) => c.jour === col.jour)?.creneaux.find((c) => c.minutes <= minute && minute < c.minutes + c.duree);
    if (sous) {
      if (sous.statut === 'libre' && sous.type !== 'decouverte') return surCours(sous, `e:${e.id}`);
      return setMessage('Ce créneau est déjà pris.');
    }
    const i = Math.max(0, Math.min(NB - DUREE / PAS, Math.round((ev.clientY - col.top - H_LIGNE / 2) / H_LIGNE)));
    surQuart(col.jour, i, `e:${e.id}`);
  }

  return (
    <div className="planning">
      {eleveGlisse?.bouge && <div className="eleve-fantome" style={{ left: eleveGlisse.x, top: eleveGlisse.y }} aria-hidden="true">{eleveGlisse.prenom}</div>}
      <section className="planning-semaine">
        <div className="planning-barre">
          <div className="planning-titre">
            <h1 style={{ fontSize: 30 }}>Ma <strong>semaine</strong></h1>
            <p className="petit">{titreSemaine} · heure de {fuseau.split('/')[1]?.replace('_', ' ') ?? fuseau}</p>
          </div>
          <div className="planning-nav-semaine">
            <Link href={`/admin?semaine=${semainePrecedente}`} className="bouton bouton-contour">← Précédente</Link>
            <Link href={`/admin?semaine=${semaineSuivante}`} className="bouton bouton-contour">Suivante →</Link>
          </div>
        </div>
        <div className="planning-outils">
          <div className="mode-choix" role="group" aria-label="Un clic sur une heure vide crée">
            <span className="petit">Un clic sur une heure vide crée :</span>
            <div className="segment">
              <button type="button" aria-pressed={mode === 'cours'} className={mode === 'cours' ? 'actif' : ''} onClick={() => setMode('cours')}>Cours {DUREE} min</button>
              <button type="button" aria-pressed={mode === 'decouverte'} className={mode === 'decouverte' ? 'actif' : ''} onClick={() => setMode('decouverte')}>Appel découverte 15 min</button>
            </div>
          </div>
          <button type="button" className="bouton" onClick={() => setFormOuvert(!formOuvert)}>+ Plusieurs créneaux</button>
        </div>

        {formOuvert && (
          <OuvrirCreneaux jours={colonnes} onValider={(v) => { lancer(ouvrirCreneaux, v, 'Créneaux ouverts.'); setFormOuvert(false); }} />
        )}

        <p style={{ color: 'var(--titre)' }}>
          <strong>{reserves}</strong> séances · <strong>{tous.length - reserves}</strong> créneaux libres
          {enCours && ' · enregistrement…'}
        </p>
        {message && <p role="status" className="encart" style={{ padding: 14 }}>{message}</p>}

        {choisi && (
          <div className="encart planning-selection">
            <span><strong>{choisi.type === 'decouverte' ? (choisi.contact?.prenom ? `Appel découverte avec ${choisi.contact.prenom}` : 'Appel découverte libre') : (choisi.prenom ?? 'Créneau libre')}</strong> à {joli(choisi.heure)} · clique sur un autre quart d'heure pour le déplacer.</span>
            {choisi.contact && (
              <span className="petit" style={{ flexBasis: '100%' }}>
                {choisi.contact.email}{choisi.contact.telephone ? ` · ${choisi.contact.telephone}` : ''}
                {choisi.contact.enfant ? ` · enfant : ${choisi.contact.enfant}` : ''}{choisi.contact.niveau ? ` (${choisi.contact.niveau})` : ''}
                {choisi.contact.message ? ` · « ${choisi.contact.message} »` : ''}
              </span>
            )}
            {choisi.statut === 'reserve' && (choisi.zoom
              ? <a href={choisi.zoom} target="_blank" rel="noreferrer" className="bouton">Ouvrir Zoom</a>
              : <button type="button" className="bouton" onClick={() => lancer(recreerZoom, { creneauId: choisi.id }, 'Lien Zoom créé.')}>Recréer le lien Zoom</button>)}
            {choisi.statut === 'reserve' && (
              <ZoomLienForm
                key={choisi.id}
                lien={choisi.zoom ?? ''}
                onValider={(lien) => lancer(enregistrerZoomLien, { creneauId: choisi.id, lien }, 'Lien Zoom enregistré et envoyé.')}
              />
            )}
            {choisi.statut === 'reserve' && (
              <button type="button" className="bouton bouton-contour" onClick={() => { if (confirm(`Libérer ${choisi.type === 'decouverte' ? 'cet appel' : `la séance de ${choisi.prenom}`} ? Le parent sera prévenu.`)) { setCoursChoisi(null); lancer(libererCreneau, { creneauId: choisi.id }, 'Séance libérée.'); } }}>Libérer la séance</button>
            )}
            {choisi.statut === 'libre' && (
              <button type="button" className="bouton bouton-contour" onClick={() => { setCoursChoisi(null); lancer(supprimerCreneau, { creneauId: choisi.id }, 'Créneau supprimé.'); }}>Supprimer le créneau</button>
            )}
            <button type="button" className="lien" onClick={() => setCoursChoisi(null)}>Annuler</button>
          </div>
        )}

        <div className="planning-corps">
          <aside className="planning-eleves">
            <h2>Mes élèves</h2>
            <p className="petit">Glisse un prénom à n'importe quel quart d'heure, ou sur un créneau « Libre ». Tu peux aussi cliquer sur le prénom, puis sur l'heure.</p>
            {enfants.length === 0 && <p className="petit">Aucun élève pour l'instant.</p>}
            {enfants.map((e) => (
              <button key={e.id} type="button"
                onPointerDown={(ev) => eleveBas(ev, e)}
                onPointerMove={eleveBouge}
                onPointerUp={(ev) => eleveHaut(ev, e)}
                onPointerCancel={() => { eleveP.current = null; setEleveGlisse(null); setApercu(null); }}
                onKeyDown={(ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); setCoursChoisi(null); setEleveChoisi(eleveChoisi === e.id ? null : e.id); } }}
                className={`eleve ${eleveChoisi === e.id ? 'eleve-choisi' : ''}`} aria-pressed={eleveChoisi === e.id}>
                {e.prenom}{e.niveau ? ` · ${e.niveau}` : ''}
              </button>
            ))}
            <AjoutEleve onAjout={(v) => lancer(ajouterEleve, v, 'Élève ajouté.')} />
          </aside>
          <div className="planning-grille-boite">
            <div className="grille-temps" ref={grille} style={{ '--h-ligne': `${H_LIGNE}px` }}>
              <div className="grille-heures" aria-hidden="true">
                {Array.from({ length: NB }, (_, i) => (
                  <span key={i} className={i % 4 === 0 ? 'tranche-heure' : ''} style={{ height: H_LIGNE }}>{joli(heureDe(i))}</span>
                ))}
              </div>
              {colonnes.map((col) => (
                <div key={col.jour} className="grille-jour">
                  <h3>{col.libelle}</h3>
                  <div className="grille-colonne" data-col={col.jour} style={{ height: NB * H_LIGNE }}
                    onDragOver={(ev) => {
                      ev.preventDefault();
                      const i = quartVise(ev);
                      if (apercu?.jour !== col.jour || apercu?.i !== i) setApercu({ jour: col.jour, i });
                    }}
                    onDragLeave={(ev) => { if (!ev.currentTarget.contains(ev.relatedTarget)) setApercu(null); }}
                    onDrop={(ev) => { ev.preventDefault(); const i = quartVise(ev); const v = ev.dataTransfer.getData('text/plain'); finGlisse(); surQuart(col.jour, i, v); }}>
                    {Array.from({ length: NB }, (_, i) => (
                      <button key={i} type="button" className={`quart ${i % 4 === 0 ? 'quart-heure' : ''}`}
                        aria-label={`${col.libelle} à ${joli(heureDe(i))}`}
                        onClick={() => surQuart(col.jour, i)}>
                        <span aria-hidden="true">{joli(heureDe(i))}</span>
                      </button>
                    ))}
                    {apercu?.jour === col.jour && (() => {
                      const ok = libreA(col.jour, apercu.i);
                      return (
                        <div aria-hidden="true" className={`apercu ${ok ? '' : 'apercu-occupe'}`} style={{ top: apercu.i * H_LIGNE, height: (DUREE / PAS) * H_LIGNE }}>
                          <span>{joli(heureDe(apercu.i))} – {joli(heureDe(apercu.i + DUREE / PAS))}{ok ? '' : ' · occupé'}</span>
                        </div>
                      );
                    })()}
                    {col.creneaux.map((c) => {
                      const d = deplace?.id === c.id && deplace.bouge ? deplace : null;
                      const debutMin = d ? DEBUT * 60 + d.i * PAS : c.minutes;
                      const haut = ((debutMin - DEBUT * 60) / PAS) * H_LIGNE;
                      if (haut < 0 || haut >= NB * H_LIGNE) return null;
                      const fin = debutMin + c.duree;
                      const ok = d ? librePour(d.jour, d.i, c.id, c.duree) : true;
                      const appel = c.type === 'decouverte';
                      const P = pointeur.current;
                      const dx = d && P ? P.cols.find((k) => k.jour === d.jour).left - P.cols.find((k) => k.jour === col.jour).left : 0;
                      const hhmm = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}h${String(m % 60).padStart(2, '0')}`;
                      return (
                        <button key={c.id} type="button"
                          className={`cours ${appel ? 'cours-appel' : ''} ${c.statut === 'reserve' ? 'cours-pris' : 'cours-libre'} ${coursChoisi === c.id ? 'cours-choisi' : ''} ${d ? (ok ? 'cours-deplace' : 'cours-deplace cours-bloque') : ''}`}
                          style={{ top: haut + 2, height: (c.duree / PAS) * H_LIGNE - 4, transform: dx ? `translateX(${dx}px)` : undefined }}
                          onPointerDown={(ev) => pointeurBas(ev, c, col.jour)}
                          onPointerMove={pointeurBouge}
                          onPointerUp={() => pointeurHaut(c)}
                          onPointerCancel={() => { pointeur.current = null; setDeplace(null); }}
                          onKeyDown={(ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); surCours(c); } }}
                          onDragOver={(ev) => {
                            // Un élève glissé depuis la liste sur un créneau libre
                            if (c.statut === 'libre' && !appel) { ev.preventDefault(); ev.stopPropagation(); setApercu(null); }
                          }}
                          onDrop={(ev) => {
                            const v = ev.dataTransfer.getData('text/plain');
                            if (v.startsWith('e:') && c.statut === 'libre' && !appel) { ev.preventDefault(); ev.stopPropagation(); finGlisse(); surCours(c, v); }
                          }}>
                          <span className="petit cours-heure">{hhmm(debutMin)} – {hhmm(fin)}{ok ? '' : ' · occupé'}</span>
                          <strong>{appel ? (c.contact?.prenom ? `Appel · ${c.contact.prenom}` : 'Appel libre') : (c.prenom ?? 'Libre')}</strong>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="planning-mobile">
          <div className="planning-jours-mobile" role="group" aria-label="Choisir un jour">
            {colonnes.map((col) => (
              <button key={col.jour} type="button" aria-pressed={jourMobile === col.jour} onClick={() => setJourMobile(col.jour)}>
                <span>{col.libelle.split(' ')[0]}</span><strong>{col.jour.slice(-2)}</strong>
              </button>
            ))}
          </div>
          <div className="carte planning-jour-mobile">
            <h2>{colonneMobile?.libelle}</h2>
            {Array.from({ length: NB }, (_, i) => {
              const minutes = DEBUT * 60 + i * PAS;
              const debut = colonneMobile?.creneaux.find((c) => c.minutes === minutes);
              const occupe = colonneMobile?.creneaux.some((c) => c.minutes < minutes && minutes < c.minutes + c.duree);
              if (occupe) return null;
              return debut ? (
                <button key={i} type="button" className={`planning-slot ${debut.statut === 'reserve' ? 'planning-slot-pris' : 'planning-slot-libre'}`} onClick={() => surCours(debut)}>
                  <span>{joli(heureDe(i))}</span><strong>{debut.type === 'decouverte' ? (debut.contact?.prenom || 'Appel libre') : (debut.prenom || 'Libre')}</strong>
                  <span>{debut.duree} min</span>
                </button>
              ) : (
                <button key={i} type="button" className="planning-slot planning-slot-vide" onClick={() => surQuart(colonneMobile.jour, i)}>
                  <span>{joli(heureDe(i))}</span><strong>Libre</strong><span>＋</span>
                </button>
              );
            })}
          </div>
        </div>
        <section className="planning-prochaines">
          <h2>Prochaines <strong>séances</strong></h2>
          <div className="grille">
            {colonnes.flatMap((col) => col.creneaux.filter((c) => c.statut === 'reserve').map((c) => (
              <button key={c.id} type="button" className="carte planning-prochaine" onClick={() => setCoursChoisi(c.id)}>
                <span className="petit">{col.libelle} · {joli(c.heure)} · {c.duree} min</span>
                <strong>{c.type === 'decouverte' ? (c.contact?.prenom || 'Appel découverte') : c.prenom}</strong>
                <span className="petit">{c.zoom ? 'Lien Zoom disponible' : 'Lien Zoom à ajouter'}</span>
              </button>
            )))}
          </div>
        </section>
        <p className="petit">Clique sur une heure vide pour ouvrir un cours de {DUREE} minutes ou un appel découverte de 15 minutes, selon le choix en haut. Les appels libres apparaissent sur la page publique « Appel découverte ». Glisse un cours pour le déplacer : le lien Zoom est mis à jour et le parent reçoit un e-mail.</p>
      </section>
    </div>
  );
}

function OuvrirCreneaux({ jours, onValider }) {
  const [jour, setJour] = useState(jours[0].jour);
  const [heures, setHeures] = useState('9h, 9h45, 10h30');
  const [type, setType] = useState('cours');
  return (
    <form className="encart formulaire-ligne" onSubmit={(e) => {
      e.preventDefault();
      // Accepte "9", "9h", "9h45", "09:45" ; arrondi au quart d'heure inférieur
      const liste = heures.split(/[,;\s]+/).map((h) => h.trim().match(/^(\d{1,2})(?:[:h](\d{2})?)?$/i))
        .filter((m) => m && +m[1] < 24 && +(m[2] ?? 0) < 60)
        .map((m) => `${m[1].padStart(2, '0')}:${String(Math.floor(+(m[2] ?? 0) / 15) * 15).padStart(2, '0')}`);
      onValider({ jour, heures: liste, type });
    }}>
      <label>Jour
        <select value={jour} onChange={(e) => setJour(e.target.value)}>
          {jours.map((j) => <option key={j.jour} value={j.jour}>{j.libelle}</option>)}
        </select>
      </label>
      <label>Type
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="cours">Cours 45 min</option>
          <option value="decouverte">Appel découverte 15 min</option>
        </select>
      </label>
      <label>Heures de début (séparées par des virgules)
        <input value={heures} onChange={(e) => setHeures(e.target.value)} />
      </label>
      <button className="bouton">Ouvrir</button>
    </form>
  );
}

function AjoutEleve({ onAjout }) {
  const [ouvert, setOuvert] = useState(false);
  const [v, setV] = useState({ prenom: '', niveau: '' });
  if (!ouvert) return <button type="button" className="lien" style={{ color: 'var(--fond)' }} onClick={() => setOuvert(true)}>+ Ajouter un élève</button>;
  return (
    <form className="formulaire" onSubmit={(e) => { e.preventDefault(); onAjout(v); setV({ prenom: '', niveau: '' }); setOuvert(false); }}>
      <label htmlFor="ae-prenom">Prénom</label>
      <input id="ae-prenom" required value={v.prenom} onChange={(e) => setV({ ...v, prenom: e.target.value })} />
      <label htmlFor="ae-niveau">Niveau</label>
      <input id="ae-niveau" value={v.niveau} onChange={(e) => setV({ ...v, niveau: e.target.value })} placeholder="CE1" />
      <button className="bouton bouton-clair">Ajouter</button>
    </form>
  );
}

function ZoomLienForm({ lien, onValider }) {
  const [valeur, setValeur] = useState(lien);
  return (
    <form className="formulaire-ligne zoom-lien-form" onSubmit={(e) => { e.preventDefault(); onValider(valeur); }}>
      <label htmlFor="zoom-lien-manuel">Lien Zoom du cours
        <input id="zoom-lien-manuel" type="url" required placeholder="https://zoom.us/j/…" value={valeur} onChange={(e) => setValeur(e.target.value)} />
      </label>
      <button className="bouton bouton-contour">Enregistrer et envoyer</button>
    </form>
  );
}
