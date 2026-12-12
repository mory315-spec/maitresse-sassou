'use client';

import { useEffect, useMemo, useRef, useState, useTransition } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Icone from '@/components/ecole/Icone';
import { noterAvancement, corrigerQuestion, terminerLecon, ajouterTemps } from '@/app/ecole/actions';

// **mot** → gras
function enLigne(txt) {
  return String(txt).split(/(\*\*[^*]+\*\*)/g).map((m, k) =>
    m.startsWith('**') && m.endsWith('**') && m.length > 4 ? <strong key={k}>{m.slice(2, -2)}</strong> : m);
}

function Bloc({ icone, fond, titre, children }) {
  return (
    <section className="e-carte e-bloc">
      <div className="e-bloc-titre"><span className="e-icone-matiere" style={{ background: fond }}><Icone nom={icone} taille={30} /></span><h2>{titre}</h2></div>
      {children}
    </section>
  );
}

export default function LecteurLecon({ enfantId, lecon, m, questions, dejaTerminee, reprise, suivante }) {
  const router = useRouter();
  const c = lecon.contenu;

  // Les écrans de la leçon, selon notre méthode
  const ecrans = useMemo(() => {
    const liste = [{ type: 'lecon', nom: 'La leçon' }];
    if (c.exemples.length) liste.push({ type: 'decouvre', nom: 'Je découvre' });
    if (c.retenir.length) liste.push({ type: 'comprends', nom: 'Je comprends' });
    questions.forEach((q, i) => liste.push({ type: 'question', i, nom: i === questions.length - 1 && questions.length > 1 ? 'Je travaille seul' : "Je m'entraîne" }));
    liste.push({ type: 'fin', nom: 'Bravo' });
    return liste;
  }, [c, questions]);
  const total = ecrans.length;
  const depart = !dejaTerminee && reprise > 0 ? Math.min(total - 2, Math.round((reprise / 100) * total)) : 0;

  const [ecran, setEcran] = useState(Math.max(0, depart));
  const [reponse, setReponse] = useState('');
  const [correction, setCorrection] = useState(null); // { juste, bonne, essai }
  const [essais, setEssais] = useState({}); // i -> nombre d'essais
  const [premierCoup, setPremierCoup] = useState({}); // i -> juste du premier coup
  const [revoir, setRevoir] = useState(false);
  const [fini, setFini] = useState(dejaTerminee);
  const [enCours, demarrer] = useTransition();
  const haut = useRef(null);

  const e = ecrans[ecran];
  const pourcent = Math.round((ecran / (total - 1)) * 100);

  // Temps d'apprentissage : 30 s envoyées toutes les 30 s quand la page est visible
  useEffect(() => {
    const t = setInterval(() => { if (document.visibilityState === 'visible') ajouterTemps({ enfantId, secondes: 30 }).catch(() => {}); }, 30000);
    return () => clearInterval(t);
  }, [enfantId]);

  function aller(n) {
    setEcran(n); setReponse(''); setCorrection(null); setRevoir(false);
    if (!fini && n < total - 1) noterAvancement({ enfantId, leconId: lecon.id, etape: n, total: total - 1 }).catch(() => {});
    haut.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function valider() {
    if (e.type !== 'question') return ecrans[ecran + 1]?.type === 'fin' ? finir() : aller(ecran + 1);
    if (correction?.juste || (correction && correction.essai >= 2)) return passerApresQuestion();
    if (!String(reponse).trim()) return;
    demarrer(async () => {
      const r = await corrigerQuestion({ enfantId, leconId: lecon.id, index: e.i, reponse });
      if (r.erreur) return setCorrection({ juste: false, message: r.erreur, essai: 9 });
      const essai = (essais[e.i] ?? 0) + 1;
      setEssais({ ...essais, [e.i]: essai });
      if (essai === 1) setPremierCoup({ ...premierCoup, [e.i]: r.juste });
      setCorrection({ juste: r.juste, bonne: r.bonne, essai });
    });
  }

  function passerApresQuestion() {
    const derniere = e.i === questions.length - 1;
    if (!derniere) return aller(ecran + 1);
    finir();
  }

  function finir() {
    demarrer(async () => {
      const justes = questions.filter((_, i) => premierCoup[i]).length;
      if (!dejaTerminee) await terminerLecon({ enfantId, leconId: lecon.id, justesPremierCoup: justes, total: total - 1 });
      setFini(true);
      aller(total - 1);
      router.refresh();
    });
  }

  function reessayer() { setReponse(''); setCorrection(null); }

  const q = e.type === 'question' ? questions[e.i] : null;
  const justesFin = questions.filter((_, i) => premierCoup[i]).length;
  const libelleBouton = e.type !== 'question' ? 'Valider et continuer'
    : correction?.juste || correction?.essai >= 2 ? (e.i === questions.length - 1 ? 'Terminer la leçon' : 'Continuer') : 'Valider et continuer';

  return (
    <div className="e-lecon" ref={haut} style={{ scrollMarginTop: 120 }}>
      <Link href={`/ecole/lecons?matiere=${m.moduleId}`} className="e-fil">
        <span className="e-icone-matiere" style={{ background: m.couleur }}><Icone nom={m.icone} taille={28} /></span>
        <Icone nom="chevron" taille={18} />{m.nom}{lecon.branche ? ` · ${lecon.branche}` : ''}
      </Link>
      <h1>{lecon.titre}</h1>
      {lecon.numero && <p className="e-lecon-num">Leçon {lecon.numero}</p>}
      <div className="e-barre" style={{ height: 14 }}><span style={{ width: `${pourcent}%` }} /></div>
      <div className="e-etapes-noms" aria-label="Étapes de la leçon">
        {[...new Set(ecrans.slice(0, -1).map((x) => x.nom))].map((nom) => {
          const premier = ecrans.findIndex((x) => x.nom === nom);
          const dernier = ecrans.map((x) => x.nom).lastIndexOf(nom);
          const etat = ecran > dernier ? 'fait' : ecran >= premier ? 'actif' : '';
          return <span key={nom} className={etat}>{etat === 'fait' ? '✓ ' : ''}{nom}</span>;
        })}
      </div>

      {(e.type === 'lecon' || revoir) && (
        <>
          {c.intro.length > 0 && (
            <Bloc icone="livre" fond="#F3C9BD" titre={revoir ? 'Je revois la leçon' : 'La leçon'}>
              {c.intro.map((p, k) => <p key={k}>{enLigne(p)}</p>)}
            </Bloc>
          )}
          {c.sections.map((sec, k) => (
            <Bloc key={k} icone="ampoule" fond="#DCEDE5" titre={sec.titre}>
              {sec.blocs.map((b, j) => b.t === 'ul' ? <ul key={j}>{b.v.map((x, n) => <li key={n}>{enLigne(x)}</li>)}</ul> : <p key={j}>{enLigne(b.v)}</p>)}
            </Bloc>
          ))}
          {revoir && c.retenir.length > 0 && <Bloc icone="ampoule" fond="#DCEDE5" titre="Je retiens">{c.retenir.map((r, k) => <p key={k}>{enLigne(r)}</p>)}</Bloc>}
        </>
      )}

      {e.type === 'decouvre' && !revoir && (
        <Bloc icone="livre" fond="#F3C9BD" titre={c.exemples.length > 1 ? 'Exemples' : 'Exemple'}>
          <ul>{c.exemples.map((x, k) => <li key={k}>{enLigne(x)}</li>)}</ul>
        </Bloc>
      )}

      {e.type === 'comprends' && !revoir && (
        <>
          <Bloc icone="ampoule" fond="#DCEDE5" titre="Je retiens">{c.retenir.map((r, k) => <p key={k}>{enLigne(r)}</p>)}</Bloc>
          {c.exemples.length > 0 && <Bloc icone="livre" fond="#F3C9BD" titre="Exemple"><p>{enLigne(c.exemples[0])}</p></Bloc>}
        </>
      )}

      {q && !revoir && (
        <>
          {c.retenir.length > 0 && <Bloc icone="ampoule" fond="#DCEDE5" titre="Je retiens"><p>{enLigne(c.retenir[0])}</p></Bloc>}
          <Bloc icone="trophee" fond="#DCEDE5" titre={`Petit quiz${questions.length > 1 ? ` · ${e.i + 1}/${questions.length}` : ''}`}>
            <p>{q.question}</p>
            {q.choix ? (
              <div className="e-choix" role="radiogroup">
                {q.choix.map((ch) => {
                  const etat = correction && reponse === ch ? (correction.juste ? 'juste' : 'faux') : correction?.essai >= 2 && ch === correction.bonne ? 'juste' : reponse === ch ? 'choisi' : '';
                  return (
                    <button key={ch} type="button" role="radio" aria-checked={reponse === ch} className={etat} disabled={!!correction}
                      onClick={() => setReponse(ch)}><span className="rond" />{ch}</button>
                  );
                })}
              </div>
            ) : (
              <input className="e-saisie" value={reponse} disabled={!!correction} onChange={(ev) => setReponse(ev.target.value)} placeholder="Écris ta réponse" autoComplete="off" spellCheck={false}
                onKeyDown={(ev) => { if (ev.key === 'Enter') valider(); }} />
            )}
            {correction && (
              correction.juste
                ? <p className="e-correction ok" role="status"><strong>Bravo, c'est juste !</strong>{c.retenir[0] ? ` ${c.retenir[0]}` : ''}</p>
                : correction.essai >= 2
                  ? <p className="e-correction ko" role="status"><strong>La bonne réponse était : {correction.bonne}.</strong> {c.retenir[0] ? `Souviens-toi : ${c.retenir[0]}` : 'Relis la leçon pour bien la retenir.'}</p>
                  : <p className="e-correction ko" role="status"><strong>Pas tout à fait.</strong> Relis l'explication, puis réessaie.</p>
            )}
            {correction && !correction.juste && correction.essai < 2 && (
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <button type="button" className="e-bouton e-bouton-ligne" onClick={reessayer}>Réessayer</button>
                <button type="button" className="e-bouton e-bouton-ligne" onClick={() => setRevoir(true)}>Revoir la leçon</button>
              </div>
            )}
          </Bloc>
        </>
      )}

      {revoir && <div className="e-actions-lecon"><button type="button" className="e-bouton" onClick={() => { setRevoir(false); reessayer(); }}>Je réessaie la question <Icone nom="fleche" taille={20} /></button></div>}

      {e.type === 'fin' && (
        <section className="e-carte e-bloc" style={{ alignItems: 'center', textAlign: 'center', padding: 32 }}>
          <span className="e-medaille" style={{ width: 84, height: 84 }}><Icone nom="trophee" taille={40} /></span>
          <h2 style={{ fontSize: 32 }}>Bravo, leçon terminée !</h2>
          {questions.length > 0 && Object.keys(premierCoup).length > 0 && <p>{justesFin} bonne{justesFin > 1 ? 's' : ''} réponse{justesFin > 1 ? 's' : ''} du premier coup sur {questions.length}.</p>}
          <div className="e-actions-lecon" style={{ width: '100%' }}>
            {suivante && <Link href={`/ecole/lecons/${suivante.id}`} className="e-bouton">Leçon suivante : {suivante.titre} <Icone nom="fleche" taille={20} /></Link>}
            <button type="button" className="e-bouton e-bouton-ligne" onClick={() => { setPremierCoup({}); setEssais({}); aller(0); }}>Revoir la leçon</button>
          </div>
        </section>
      )}

      {e.type !== 'fin' && !revoir && (
        <div className="e-actions-lecon">
          {ecran > 0 && <button type="button" className="e-bouton e-bouton-ligne" style={{ flex: '0 0 auto', minWidth: 0 }} onClick={() => aller(ecran - 1)} aria-label="Étape précédente"><Icone nom="retour" taille={22} /></button>}
          <button type="button" className="e-bouton" disabled={enCours || (q && !correction && !String(reponse).trim())} onClick={valider}>
            {enCours ? 'Un instant…' : libelleBouton} <Icone nom="fleche" taille={22} />
          </button>
        </div>
      )}
    </div>
  );
}
