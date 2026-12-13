'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { TYPES, COULEURS, FONDS, TEINTES, ICONES, PAGES, PAGES_SITE, NOMS_COULEURS_THEME, sectionVide, blocVide, nouvelId } from '@/lib/site/defauts';
import { enregistrerSite, envoyerImage, listerImages } from '@/app/admin/site/actions';
import { Dessin } from '@/components/site/RenduSections';
import { demanderIA } from '@/app/admin/site/ia';
import { appliquerOperations } from '@/lib/site/ia-ops';

// Icônes au trait, façon Shopify
const TRACES = {
  heros: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="m3 16 5-5 4 4 3-3 6 6" /><circle cx="15.5" cy="8.5" r="1.5" /></>,
  bandeau: <><rect x="3" y="4" width="18" height="7" rx="2" /><path d="M3 15h18M3 19h12" /></>,
  cartes: <><rect x="3" y="4" width="7" height="16" rx="1.5" /><rect x="14" y="4" width="7" height="16" rx="1.5" /></>,
  texte_image: <><rect x="3" y="5" width="8" height="14" rx="1.5" /><path d="M14 7h7M14 11h7M14 15h5" /></>,
  accompagnements: <><rect x="3" y="3" width="8" height="8" rx="1.5" /><rect x="13" y="3" width="8" height="8" rx="1.5" /><rect x="3" y="13" width="8" height="8" rx="1.5" /><rect x="13" y="13" width="8" height="8" rx="1.5" /></>,
  avis: <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />,
  programmes: <><path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z" /><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z" /></>,
  livrets: <><path d="M5 3h11a3 3 0 0 1 3 3v15H8a3 3 0 0 1-3-3z" /><path d="M5 18a3 3 0 0 1 3-3h11" /></>,
  offres: <><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20" /></>,
  faq: <><circle cx="12" cy="12" r="9" /><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14" /><path d="M12 17.5h.01" /></>,
  appel: <><path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z" /><path d="M15 9a4 4 0 0 1 0 6M18 6a8 8 0 0 1 0 12" /></>,
  texte: <path d="M4 6h16M4 10h16M4 14h10M4 18h12" />,
  image: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="m3 16 5-5 4 4 3-3 6 6" /></>,
  services_detail: <><path d="M8 6h13M8 12h13M8 18h13" /><circle cx="4" cy="6" r="1" /><circle cx="4" cy="12" r="1" /><circle cx="4" cy="18" r="1" /></>,
  contenu_page: <><path d="M21 8 12 3 3 8l9 5 9-5z" /><path d="M3 8v8l9 5 9-5V8" /><path d="M12 13v8" /></>,
  annonce: <><path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z" /><path d="M15 9a4 4 0 0 1 0 6" /></>,
  entete: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18" /></>,
  pied: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 15h18" /></>,
  theme: <><circle cx="12" cy="12" r="9" /><circle cx="8" cy="10" r="1.2" /><circle cx="12" cy="7.5" r="1.2" /><circle cx="16" cy="10" r="1.2" /><path d="M12 21a2.5 2.5 0 0 1 0-5h2a3 3 0 0 0 3-3" /></>,
  oeil: <><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></>,
  oeil_barre: <><path d="M3 3l18 18" /><path d="M10.6 5.1A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4.1M6.6 6.6A17 17 0 0 0 2 12s3.6 7 10 7a9.7 9.7 0 0 0 5.4-1.6" /><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" /></>,
  plus: <><circle cx="12" cy="12" r="9" /><path d="M12 8v8M8 12h8" /></>,
  chevron: <path d="m9 6 6 6-6 6" />,
};
const Ic = ({ nom, taille = 18 }) => <svg className="ed-ic" width={taille} height={taille} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{TRACES[nom] ?? TRACES.texte}</svg>;

const copie = (x) => JSON.parse(JSON.stringify(x));
const sansGras = (t = '') => String(t).replace(/\*\*/g, '');
const deplacer = (liste, de, vers) => { const l = [...liste]; const [x] = l.splice(de, 1); l.splice(vers, 0, x); return l; };

function nomSection(s) {
  const r = s.reglages ?? {};
  const t = sansGras(r.titre || r.surtitre || '');
  return t ? (t.length > 34 ? `${t.slice(0, 34)}…` : t) : TYPES[s.type]?.nom;
}

// ------------------------------------------------------------------ Champs
function Champ({ def, valeur, changer }) {
  const id = useRef(`c${Math.random().toString(36).slice(2, 8)}`).current;
  const label = <label htmlFor={id} className="ed-label">{def.label}</label>;
  switch (def.type) {
    case 'texte':
      return <div className="ed-champ">{label}<input id={id} value={valeur ?? ''} onChange={(e) => changer(e.target.value)} /></div>;
    case 'lien':
      return <div className="ed-champ">{label}<input id={id} list="ed-pages" value={valeur ?? ''} placeholder="/page ou https://…" onChange={(e) => changer(e.target.value)} /></div>;
    case 'texte_long': case 'lignes':
      return <div className="ed-champ">{label}<textarea id={id} rows={def.type === 'lignes' ? 4 : 5} value={valeur ?? ''} onChange={(e) => changer(e.target.value)} /></div>;
    case 'titre':
      return <ChampTitre id={id} label={label} valeur={valeur} changer={changer} />;
    case 'case':
      return <label className="ed-case"><input type="checkbox" checked={valeur !== false} onChange={(e) => changer(e.target.checked)} /><span>{def.label}</span></label>;
    case 'choix':
      return <div className="ed-champ">{label}<div className="ed-segments">{Object.entries(def.options).map(([k, v]) => <button key={k} type="button" className={valeur === k ? 'actif' : ''} onClick={() => changer(k)}>{v}</button>)}</div></div>;
    case 'couleur': case 'teinte': case 'fond': {
      const palette = def.type === 'couleur' ? COULEURS : def.type === 'teinte' ? TEINTES : FONDS;
      return <div className="ed-champ"><span className="ed-label">{def.label}</span><div className="ed-pastilles">{Object.entries(palette).map(([k, v]) => (
        <button key={k} type="button" title={v.nom} aria-label={v.nom} aria-pressed={valeur === k} className={valeur === k ? 'actif' : ''}
          style={{ background: v.fond ?? (v.css === 'transparent' ? 'var(--fond)' : v.css) }} onClick={() => changer(k)} />))}</div></div>;
    }
    case 'icone':
      return <div className="ed-champ"><span className="ed-label">{def.label}</span><div className="ed-icones">{Object.entries(ICONES).map(([k, v]) => (
        <button key={k} type="button" title={v} aria-label={v} className={valeur === k ? 'actif' : ''} onClick={() => changer(k)}><Dessin nom={k} taille={20} /></button>))}</div></div>;
    case 'image':
      return <ChampImage label={def.label} valeur={valeur} changer={changer} />;
    default:
      return null;
  }
}

function ChampTitre({ id, label, valeur, changer }) {
  const ref = useRef(null);
  function gras() {
    const el = ref.current; if (!el) return;
    const v = valeur ?? ''; const a = el.selectionStart; const b = el.selectionEnd;
    if (a === b) return;
    changer(`${v.slice(0, a)}**${v.slice(a, b)}**${v.slice(b)}`);
  }
  return (
    <div className="ed-champ">{label}
      <div className="ed-titre"><textarea ref={ref} id={id} rows={2} value={valeur ?? ''} onChange={(e) => changer(e.target.value)} />
        <button type="button" onClick={gras} title="Mettre en gras les mots sélectionnés"><b>B</b></button></div>
      <small className="ed-aide">Sélectionne des mots puis clique sur B pour les mettre en valeur.</small>
    </div>
  );
}

// Réduit les photos avant l'envoi (2000 px max, WebP) : envoi plus rapide et pages plus légères
async function reduireImage(fichier) {
  if (!/^image\/(jpeg|png|webp)$/.test(fichier.type)) return fichier;
  try {
    const img = await createImageBitmap(fichier);
    const echelle = Math.min(1, 2000 / Math.max(img.width, img.height));
    if (echelle === 1 && fichier.size < 900 * 1024) return fichier;
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(img.width * echelle); canvas.height = Math.round(img.height * echelle);
    canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise((ok) => canvas.toBlob(ok, 'image/webp', 0.85));
    if (!blob || blob.type !== 'image/webp' || blob.size >= fichier.size) return fichier;
    return new File([blob], (fichier.name || 'image').replace(/\.[^.]+$/, '') + '.webp', { type: 'image/webp' });
  } catch {
    return fichier;
  }
}

function ChampImage({ label, valeur, changer }) {
  const [etat, setEtat] = useState('');
  const [mediatheque, setMediatheque] = useState(null);
  async function envoyer(e) {
    const fichier = e.target.files?.[0]; e.target.value = '';
    if (!fichier) return;
    setEtat('Envoi…');
    try {
      const fd = new FormData(); fd.append('fichier', await reduireImage(fichier));
      const r = await envoyerImage(fd);
      if (r?.url) { changer(r.url); setEtat(''); } else setEtat(r?.erreur || "L'envoi de l'image a échoué.");
    } catch {
      setEtat("L'envoi de l'image a échoué. Vérifie ta connexion et réessaie.");
    }
  }
  return (
    <div className="ed-champ"><span className="ed-label">{label}</span>
      <div className="ed-image">
        {valeur ? <img src={valeur} alt="" /> : <span className="ed-image-vide">Aucune image</span>}
        <div className="ed-image-actions">
          <label className="ed-btn">Changer<input type="file" accept="image/*" hidden onChange={envoyer} /></label>
          <button type="button" className="ed-btn" onClick={async () => setMediatheque(mediatheque ? null : await listerImages())}>Médiathèque</button>
          {valeur && <button type="button" className="ed-lien-rouge" onClick={() => changer('')}>Retirer</button>}
        </div>
      </div>
      {etat && <small className="ed-aide">{etat}</small>}
      {mediatheque && (
        <div className="ed-mediatheque">{mediatheque.length ? mediatheque.map((u) => <button key={u} type="button" onClick={() => { changer(u); setMediatheque(null); }}><img src={u} alt="" /></button>) : <small>Aucune image envoyée pour l’instant.</small>}</div>
      )}
    </div>
  );
}

function ChampLiens({ label, liens = [], changer }) {
  return (
    <div className="ed-champ"><span className="ed-label">{label}</span>
      {liens.map((x, i) => (
        <div key={i} className="ed-lien-ligne">
          <input value={x.texte} placeholder="Texte" onChange={(e) => changer(liens.map((y, j) => (j === i ? { ...y, texte: e.target.value } : y)))} />
          <input value={x.lien} list="ed-pages" placeholder="/page" onChange={(e) => changer(liens.map((y, j) => (j === i ? { ...y, lien: e.target.value } : y)))} />
          <button type="button" className="ed-icone-btn" title="Monter" disabled={!i} onClick={() => changer(deplacer(liens, i, i - 1))}>↑</button>
          <button type="button" className="ed-icone-btn" title="Supprimer" onClick={() => changer(liens.filter((_, j) => j !== i))}>✕</button>
        </div>
      ))}
      <button type="button" className="ed-ajouter" onClick={() => changer([...liens, { texte: 'Nouveau lien', lien: '/' }])}>+ Ajouter un lien</button>
    </div>
  );
}

// Liste triable (glisser-déposer + flèches)
function ListeTriable({ elements, cle, rendu, deplacerA }) {
  const [glisse, setGlisse] = useState(null);
  const [cible, setCible] = useState(null);
  return elements.map((el, i) => (
    <div key={cle(el)} className={`ed-ligne ${cible === i && glisse !== null && glisse !== i ? 'ed-cible' : ''}`}
      draggable onDragStart={(e) => { setGlisse(i); e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', String(i)); }}
      onDragOver={(e) => { e.preventDefault(); setCible(i); }} onDragLeave={() => setCible(null)}
      onDrop={(e) => { e.preventDefault(); if (glisse !== null && glisse !== i) deplacerA(glisse, i); setGlisse(null); setCible(null); }}
      onDragEnd={() => { setGlisse(null); setCible(null); }}>
      <span className="ed-poignee" aria-hidden="true">⋮⋮</span>
      {rendu(el, i)}
      <span className="ed-fleches">
        <button type="button" title="Monter" disabled={!i} onClick={(e) => { e.stopPropagation(); deplacerA(i, i - 1); }}>↑</button>
        <button type="button" title="Descendre" disabled={i === elements.length - 1} onClick={(e) => { e.stopPropagation(); deplacerA(i, i + 1); }}>↓</button>
      </span>
    </div>
  ));
}

// ------------------------------------------------------------------ Éditeur
export default function Editeur({ pages: p0, theme: t0 }) {
  const [etat, setEtat] = useState({ pages: p0, theme: t0 });
  const [pg, setPg] = useState('accueil');
  const avant = useRef([]);
  const apres = useRef([]);
  const [choix, setChoix] = useState(null);
  const [modifie, setModifie] = useState(false);
  const [statut, setStatut] = useState('');
  const [appareil, setAppareil] = useState('ordi');
  const [ajout, setAjout] = useState(false);
  const [vueMobile, setVueMobile] = useState('reglages');
  const [ia, setIa] = useState(false);
  const iframe = useRef(null);
  const dernier = useRef(0);

  const etatRef = useRef(etat);
  const poser = (n) => { etatRef.current = n; setEtat(n); setModifie(true); setStatut(''); };
  const modifier = useCallback((fn) => {
    const s = etatRef.current;
    const n = fn(copie(s));
    const maintenant = Date.now();
    if (maintenant - dernier.current > 900) { avant.current = [...avant.current.slice(-49), s]; apres.current = []; }
    dernier.current = maintenant;
    poser(n);
  }, []);
  const annuler = () => { if (!avant.current.length) return; apres.current = [etatRef.current, ...apres.current]; const p = avant.current[avant.current.length - 1]; avant.current = avant.current.slice(0, -1); dernier.current = 0; poser(p); };
  const retablir = () => { if (!apres.current.length) return; avant.current = [...avant.current, etatRef.current]; const [p, ...r] = apres.current; apres.current = r; dernier.current = 0; poser(p); };

  const envoyer = useCallback((type, donnees) => iframe.current?.contentWindow?.postMessage({ source: 'editeur-site', type, ...donnees }, window.location.origin), []);
  useEffect(() => { envoyer('reglages', etat); }, [etat, envoyer]);
  useEffect(() => { envoyer('choisir', { id: choix?.sid ?? choix?.zone ?? null }); }, [choix, envoyer]);
  useEffect(() => {
    const recevoir = (e) => {
      if (e.origin !== window.location.origin || e.data?.source !== 'apercu-site') return;
      if (e.data.type === 'pret') { envoyer('reglages', etatRef.current); }
      if (e.data.type === 'choisir') { setChoix(e.data.id === 'entete' || e.data.id === 'pied' ? { zone: e.data.id } : { sid: e.data.id }); setVueMobile('reglages'); }
    };
    window.addEventListener('message', recevoir);
    return () => window.removeEventListener('message', recevoir);
  }, [envoyer]);
  useEffect(() => {
    const avertir = (e) => { if (modifie) { e.preventDefault(); e.returnValue = ''; } };
    window.addEventListener('beforeunload', avertir);
    return () => window.removeEventListener('beforeunload', avertir);
  }, [modifie]);
  useEffect(() => {
    const raccourcis = (e) => {
      if (!(e.metaKey || e.ctrlKey) || ['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
      if (e.key === 'z' && !e.shiftKey) { e.preventDefault(); annuler(); }
      if ((e.key === 'z' && e.shiftKey) || e.key === 'y') { e.preventDefault(); retablir(); }
    };
    window.addEventListener('keydown', raccourcis);
    return () => window.removeEventListener('keydown', raccourcis);
  });

  async function enregistrer() {
    setStatut('Enregistrement…');
    const r = await enregistrerSite(etat.pages, etat.theme);
    if (r.ok) { setModifie(false); setStatut('Enregistré ✓'); } else setStatut(r.erreur);
  }

  const section = choix?.sid ? etat.pages[pg].find((s) => s.id === choix.sid) : null;
  const iSection = section ? etat.pages[pg].indexOf(section) : -1;
  const changerSection = (fn) => modifier((s) => { const x = s.pages[pg].find((y) => y.id === choix.sid); if (x) fn(x); return s; });
  const bloc = section && choix.bid ? section.blocs.find((b) => b.id === choix.bid) : null;

  // ---------------------------------------------------------- Panneaux
  let panneau;
  if (bloc) {
    const t = TYPES[section.type].bloc;
    panneau = (
      <>
        <Retour texte={nomSection(section)} onClick={() => setChoix({ sid: section.id })} />
        <h2 className="ed-titre-panneau">{t.nom}</h2>
        {t.champs.map((c) => <Champ key={c.cle} def={c} valeur={bloc[c.cle]} changer={(v) => changerSection((x) => { const b = x.blocs.find((y) => y.id === bloc.id); if (b) b[c.cle] = v; })} />)}
        <button type="button" className="ed-supprimer" onClick={() => { changerSection((x) => { x.blocs = x.blocs.filter((y) => y.id !== bloc.id); }); setChoix({ sid: section.id }); }}>Supprimer ce bloc</button>
      </>
    );
  } else if (section) {
    const t = TYPES[section.type];
    panneau = (
      <>
        <Retour texte="Toutes les sections" onClick={() => setChoix(null)} />
        <h2 className="ed-titre-panneau"><Ic nom={section.type} /> {t.nom}</h2>
        {t.aide && <p className="ed-aide ed-aide-bloc">{t.aide}</p>}
        {t.champs.map((c) => <Champ key={c.cle} def={c} valeur={section.reglages[c.cle]} changer={(v) => changerSection((x) => { x.reglages[c.cle] = v; })} />)}
        {t.bloc && (
          <div className="ed-blocs">
            <p className="ed-groupe">{t.bloc.nom}s</p>
            <ListeTriable elements={section.blocs} cle={(b) => b.id} deplacerA={(de, vers) => changerSection((x) => { x.blocs = deplacer(x.blocs, de, vers); })}
              rendu={(b) => <button type="button" className="ed-ligne-btn" onClick={() => setChoix({ sid: section.id, bid: b.id })}>{sansGras(b.titre || b.question || b.texte || t.bloc.nom)}</button>} />
            <button type="button" className="ed-ajouter" onClick={() => { const nb = blocVide(section.type); changerSection((x) => { x.blocs.push(nb); }); setChoix({ sid: section.id, bid: nb.id }); }}>+ Ajouter : {t.bloc.nom.toLowerCase()}</button>
          </div>
        )}
        <div className="ed-actions-section">
          <button type="button" className="ed-btn" onClick={() => changerSection((x) => { x.visible = x.visible === false; })}>{section.visible === false ? <><Ic nom="oeil" taille={16} /> Afficher la section</> : <><Ic nom="oeil_barre" taille={16} /> Masquer la section</>}</button>
          <button type="button" className="ed-btn" disabled={iSection <= 0} onClick={() => modifier((s) => { s.pages[pg] = deplacer(s.pages[pg], iSection, iSection - 1); return s; })}>↑ Monter</button>
          <button type="button" className="ed-btn" disabled={iSection >= etat.pages[pg].length - 1} onClick={() => modifier((s) => { s.pages[pg] = deplacer(s.pages[pg], iSection, iSection + 1); return s; })}>↓ Descendre</button>
          {!t.fixe && <button type="button" className="ed-btn" onClick={() => { const d = copie(section); d.id = nouvelId(); d.blocs = d.blocs.map((b) => ({ ...b, id: nouvelId('b') })); modifier((s) => { s.pages[pg].splice(iSection + 1, 0, d); return s; }); setChoix({ sid: d.id }); }}>⧉ Dupliquer</button>}
        </div>
        {!t.fixe && <button type="button" className="ed-supprimer" onClick={() => { if (window.confirm('Supprimer cette section ?')) { modifier((s) => { s.pages[pg] = s.pages[pg].filter((x) => x.id !== section.id); return s; }); setChoix(null); } }}>Supprimer la section</button>}
      </>
    );
  } else if (choix?.zone === 'entete') {
    const th = etat.theme;
    const changerTheme = (fn) => modifier((s) => { fn(s.theme); return s; });
    panneau = (
      <>
        <Retour texte="Toutes les sections" onClick={() => setChoix(null)} />
        <h2 className="ed-titre-panneau"><Ic nom="entete" /> En-tête et menu</h2>
        <Champ def={{ type: 'image', label: 'Logo' }} valeur={th.logo} changer={(v) => changerTheme((t) => { t.logo = v; })} />
        <p className="ed-groupe">Liens du menu</p>
        <ListeTriable elements={th.menu} cle={(m) => m.id} deplacerA={(de, vers) => changerTheme((t) => { t.menu = deplacer(t.menu, de, vers); })}
          rendu={(m) => (
            <details className="ed-menu-item">
              <summary>{m.texte}{m.enfants?.length ? ` (${m.enfants.length})` : ''}</summary>
              <Champ def={{ type: 'texte', label: 'Texte' }} valeur={m.texte} changer={(v) => changerTheme((t) => { t.menu.find((x) => x.id === m.id).texte = v; })} />
              <Champ def={{ type: 'lien', label: 'Lien' }} valeur={m.lien} changer={(v) => changerTheme((t) => { t.menu.find((x) => x.id === m.id).lien = v; })} />
              <ChampLiens label="Sous-menu (liste déroulante)" liens={m.enfants} changer={(v) => changerTheme((t) => { t.menu.find((x) => x.id === m.id).enfants = v; })} />
              <button type="button" className="ed-lien-rouge" onClick={() => changerTheme((t) => { t.menu = t.menu.filter((x) => x.id !== m.id); })}>Supprimer ce lien</button>
            </details>
          )} />
        <button type="button" className="ed-ajouter" onClick={() => changerTheme((t) => { t.menu.push({ id: nouvelId('m'), texte: 'Nouveau', lien: '/', enfants: [] }); })}>+ Ajouter un lien au menu</button>
        {[['bouton_appel', 'Bouton contour (appel)'], ['bouton_ecole', 'Bouton plein (SassouSchool)']].map(([k, nom]) => (
          <div key={k} className="ed-sous-bloc">
            <p className="ed-groupe">{nom}</p>
            <Champ def={{ type: 'case', label: 'Afficher ce bouton' }} valeur={th[k].visible} changer={(v) => changerTheme((t) => { t[k].visible = v; })} />
            <Champ def={{ type: 'texte', label: 'Texte' }} valeur={th[k].texte} changer={(v) => changerTheme((t) => { t[k].texte = v; })} />
            <Champ def={{ type: 'lien', label: 'Lien' }} valeur={th[k].lien} changer={(v) => changerTheme((t) => { t[k].lien = v; })} />
          </div>
        ))}
      </>
    );
  } else if (choix?.zone === 'annonce') {
    const a = etat.theme.annonce;
    const changerA = (k, v) => modifier((s) => { s.theme.annonce[k] = v; return s; });
    panneau = (
      <>
        <Retour texte="Toutes les sections" onClick={() => setChoix(null)} />
        <h2 className="ed-titre-panneau"><Ic nom="annonce" /> Barre d’annonce</h2>
        <Champ def={{ type: 'case', label: 'Afficher la barre d’annonce' }} valeur={a.visible} changer={(v) => changerA('visible', v)} />
        <Champ def={{ type: 'texte', label: 'Texte' }} valeur={a.texte} changer={(v) => changerA('texte', v)} />
        <Champ def={{ type: 'lien', label: 'Lien (facultatif)' }} valeur={a.lien} changer={(v) => changerA('lien', v)} />
        <div className="ed-couleurs"><label>Fond <input type="color" value={a.fond} onChange={(e) => changerA('fond', e.target.value)} /></label>
          <label>Texte <input type="color" value={a.couleur} onChange={(e) => changerA('couleur', e.target.value)} /></label></div>
      </>
    );
  } else if (choix?.zone === 'pied') {
    const p = etat.theme.pied;
    const changerP = (k, v) => modifier((s) => { s.theme.pied[k] = v; return s; });
    panneau = (
      <>
        <Retour texte="Toutes les sections" onClick={() => setChoix(null)} />
        <h2 className="ed-titre-panneau"><Ic nom="pied" /> Pied de page</h2>
        <ChampLiens label="Première ligne de liens" liens={p.liens1} changer={(v) => changerP('liens1', v)} />
        <ChampLiens label="Deuxième ligne de liens" liens={p.liens2} changer={(v) => changerP('liens2', v)} />
        <Champ def={{ type: 'texte', label: 'Texte supplémentaire (facultatif)' }} valeur={p.texte} changer={(v) => changerP('texte', v)} />
      </>
    );
  } else if (choix?.zone === 'theme') {
    const c = etat.theme.couleurs;
    panneau = (
      <>
        <Retour texte="Toutes les sections" onClick={() => setChoix(null)} />
        <h2 className="ed-titre-panneau"><Ic nom="theme" /> Paramètres du thème</h2>
        <p className="ed-groupe">Couleurs</p>
        <div className="ed-liste-couleurs">
          {Object.entries(NOMS_COULEURS_THEME).map(([k, nom]) => (
            <label key={k} className="ed-couleur-ligne"><input type="color" value={c[k]} onChange={(e) => modifier((s) => { s.theme.couleurs[k] = e.target.value; return s; })} /><span>{nom}</span><code>{c[k]}</code></label>
          ))}
        </div>
        <Champ def={{ type: 'image', label: 'Logo' }} valeur={etat.theme.logo} changer={(v) => modifier((s) => { s.theme.logo = v; return s; })} />
      </>
    );
  } else {
    panneau = (
      <>
        <h2 className="ed-titre-panneau ed-titre-page">{PAGES[pg].nom}</h2>
        <div className="ed-carte-groupe">
          <p className="ed-groupe">En-tête</p>
          <button type="button" className="ed-zone" onClick={() => setChoix({ zone: 'annonce' })}><Ic nom="annonce" /><span>Barre d’annonce</span>{!etat.theme.annonce.visible && <em>masquée</em>}</button>
          <button type="button" className="ed-zone" onClick={() => setChoix({ zone: 'entete' })}><Ic nom="entete" /><span>En-tête et menu</span></button>
        </div>
        <div className="ed-carte-groupe">
          <p className="ed-groupe">Modèle</p>
          <ListeTriable elements={etat.pages[pg]} cle={(s) => s.id} deplacerA={(de, vers) => modifier((s) => { s.pages[pg] = deplacer(s.pages[pg], de, vers); return s; })}
            rendu={(s) => (
              <>
                <button type="button" className={`ed-ligne-btn ${s.visible === false ? 'ed-masquee' : ''}`} onClick={() => setChoix({ sid: s.id })}><Ic nom={s.type} /><span>{nomSection(s)}</span></button>
                <button type="button" className={`ed-oeil ${s.visible === false ? 'visible' : ''}`} title={s.visible === false ? 'Afficher' : 'Masquer'} aria-label={s.visible === false ? 'Afficher la section' : 'Masquer la section'} onClick={(e) => { e.stopPropagation(); modifier((st) => { const x = st.pages[pg].find((y) => y.id === s.id); x.visible = x.visible === false; return st; }); }}><Ic nom={s.visible === false ? 'oeil_barre' : 'oeil'} taille={16} /></button>
              </>
            )} />
          <div className="ed-ajout">
            <button type="button" className="ed-ajouter" onClick={() => setAjout(!ajout)}><Ic nom="plus" /> Ajouter une section</button>
            {ajout && (
              <div className="ed-ajout-liste">
                {Object.entries(TYPES).filter(([, t]) => !t.fixe).map(([k, t]) => (
                  <button key={k} type="button" onClick={() => { const s = sectionVide(k); modifier((st) => { st.pages[pg].push(s); return st; }); setAjout(false); setChoix({ sid: s.id }); }}><Ic nom={k} /> {t.nom}</button>
                ))}
              </div>
            )}
          </div>
        </div>
        <div className="ed-carte-groupe">
          <p className="ed-groupe">Pied de page</p>
          <button type="button" className="ed-zone" onClick={() => setChoix({ zone: 'pied' })}><Ic nom="pied" /><span>Pied de page</span></button>
        </div>
        <button type="button" className="ed-zone ed-theme" onClick={() => setChoix({ zone: 'theme' })}><Ic nom="theme" /><span>Paramètres du thème</span><small>Couleurs, logo</small><Ic nom="chevron" taille={16} /></button>
      </>
    );
  }

  return (
    <div className="ed">
      <datalist id="ed-pages">{PAGES_SITE.map((p) => <option key={p} value={p} />)}</datalist>
      <header className="ed-barre">
        <Link href="/admin" className="ed-quitter" onClick={(e) => { if (modifie && !window.confirm('Quitter sans enregistrer les modifications ?')) e.preventDefault(); }}>← Quitter</Link>
        <select className="ed-page" value={pg} aria-label="Page à modifier" onChange={(e) => { setPg(e.target.value); setChoix(null); setAjout(false); }}>
          {Object.entries(PAGES).map(([k, p]) => <option key={k} value={k}>{p.nom}</option>)}
        </select>
        <div className="ed-appareils" role="group" aria-label="Taille de l’aperçu">
          <button type="button" className={appareil === 'ordi' ? 'actif' : ''} onClick={() => setAppareil('ordi')} title="Ordinateur">🖥</button>
          <button type="button" className={appareil === 'mobile' ? 'actif' : ''} onClick={() => setAppareil('mobile')} title="Téléphone">📱</button>
        </div>
        <div className="ed-droite">
          <button type="button" className={`ed-btn ed-btn-ia ${ia ? 'actif' : ''}`} onClick={() => setIa(!ia)}>✨ Assistant</button>
          <button type="button" className="ed-icone-btn" title="Annuler (Ctrl+Z)" disabled={!avant.current.length} onClick={annuler}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 14 4 9l5-5" /><path d="M4 9h11a5 5 0 0 1 0 10h-3" /></svg></button>
          <button type="button" className="ed-icone-btn" title="Rétablir" disabled={!apres.current.length} onClick={retablir}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 14 5-5-5-5" /><path d="M20 9H9a5 5 0 0 0 0 10h3" /></svg></button>
          <a href={PAGES[pg].chemin} target="_blank" rel="noreferrer" className="ed-btn">Voir la page</a>
          {statut && <span className="ed-statut">{statut}</span>}
          <button type="button" className="ed-enregistrer" disabled={!modifie || statut === 'Enregistrement…'} onClick={enregistrer}>Enregistrer</button>
        </div>
      </header>
      <div className="ed-onglets-mobile">
        <button type="button" className={vueMobile === 'reglages' ? 'actif' : ''} onClick={() => setVueMobile('reglages')}>Réglages</button>
        <button type="button" className={vueMobile === 'apercu' ? 'actif' : ''} onClick={() => setVueMobile('apercu')}>Aperçu</button>
      </div>
      <div className={`ed-corps vue-${vueMobile}`}>
        <aside className="ed-panneau">{panneau}</aside>
        {ia && <Assistant key={pg} pg={pg} etatRef={etatRef} modifier={modifier} fermer={() => setIa(false)} />}
        <main className="ed-apercu">
          <div className={`ed-cadre ${appareil}`}>
            <iframe key={pg} ref={iframe} src={`/apercu/${pg}`} title={`Aperçu : ${PAGES[pg].nom}`} onLoad={() => envoyer('reglages', etatRef.current)} />
          </div>
        </main>
      </div>
    </div>
  );
}

const IDEES = ['Change le titre de la première section', 'Ajoute une question à la FAQ', 'Mets un fond pêche à la deuxième section', 'Affiche une barre d’annonce pour les livrets CE2'];

function Assistant({ pg, etatRef, modifier, fermer }) {
  const [messages, setMessages] = useState([{ role: 'ia', texte: `Bonjour ! Dis-moi ce que tu veux changer sur la page « ${PAGES[pg].nom} » : un texte, une section à ajouter, une couleur, le menu… Je modifie l’aperçu, puis tu cliques sur Enregistrer pour publier.` }]);
  const [texte, setTexte] = useState('');
  const [attente, setAttente] = useState(false);
  const fil = useRef(null);
  const images = useRef(null);
  useEffect(() => { fil.current?.scrollTo({ top: fil.current.scrollHeight, behavior: 'smooth' }); }, [messages, attente]);
  async function envoyer(m = texte) {
    const message = m.trim();
    if (!message || attente) return;
    setTexte(''); setAttente(true);
    const historique = messages.slice(1);
    setMessages((l) => [...l, { role: 'moi', texte: message }]);
    if (!images.current) images.current = await listerImages().catch(() => []);
    const etat = etatRef.current;
    const r = await demanderIA({ cle: pg, message, historique, sections: etat.pages[pg], theme: etat.theme, images: images.current });
    setAttente(false);
    if (r.erreur) return setMessages((l) => [...l, { role: 'ia', texte: r.erreur, erreur: true }]);
    let note = '';
    if (r.operations?.length) {
      const { etat: n, faits } = appliquerOperations(etatRef.current, pg, r.operations);
      if (faits.length) { modifier(() => n); note = `${faits.length} modification${faits.length > 1 ? 's' : ''} dans l’aperçu · pense à Enregistrer`; }
      else note = 'Aucune modification n’a pu être appliquée.';
    }
    setMessages((l) => [...l, { role: 'ia', texte: r.reponse || 'C’est fait.', note }]);
  }
  return (
    <div className="ed-ia" role="dialog" aria-label="Assistant IA">
      <div className="ed-ia-tete"><strong>✨ Assistant</strong><span>{PAGES[pg].nom}</span><button type="button" className="ed-icone-btn" onClick={fermer} aria-label="Fermer">✕</button></div>
      <div className="ed-ia-fil" ref={fil}>
        {messages.map((m, i) => (
          <div key={i} className={`ed-ia-msg ${m.role} ${m.erreur ? 'erreur' : ''}`}>
            <p>{m.texte}</p>
            {m.note && <small>{m.note}</small>}
          </div>
        ))}
        {attente && <div className="ed-ia-msg ia"><p className="ed-ia-points"><span /><span /><span /></p></div>}
        {messages.length === 1 && <div className="ed-ia-idees">{IDEES.map((x) => <button key={x} type="button" onClick={() => setTexte(x)}>{x}</button>)}</div>}
      </div>
      <form className="ed-ia-saisie" onSubmit={(e) => { e.preventDefault(); envoyer(); }}>
        <textarea rows={2} value={texte} placeholder="Ex. : change le titre en « … »" onChange={(e) => setTexte(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); envoyer(); } }} />
        <button type="submit" disabled={attente || !texte.trim()} aria-label="Envoyer">↑</button>
      </form>
      <small className="ed-ia-pied">L’IA peut se tromper : vérifie l’aperçu avant d’enregistrer. Annuler ↶ défait ses changements.</small>
    </div>
  );
}

function Retour({ texte, onClick }) {
  return <button type="button" className="ed-retour" onClick={onClick}>← {texte}</button>;
}
