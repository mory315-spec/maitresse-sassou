'use client';

import { useEffect, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { validerEtape, corrigerQuiz } from '@/app/programmes/[id]/actions';
import Recompense from '@/components/Recompense';

// Une étape en deux temps : 1. l'enfant lit la leçon, 2. les exercices s'ouvrent.
// exercices : [{ question, choix: [...] }] pour un choix multiple, [{ question, choix: null }] pour une réponse à écrire.
// Les bonnes réponses restent sur le serveur.
export default function Etape({ children, programmeId, enfantId, leconId, exercices, dejaValidee, apercu, libre, lienSuivante }) {
  const cle = `lu-${enfantId ?? 'apercu'}-${leconId}`;
  const [lu, setLu] = useState(dejaValidee);
  const [phase, setPhase] = useState(dejaValidee ? 'exercices' : 'lecon');
  const [reponses, setReponses] = useState({});
  const [retour, setRetour] = useState(null);
  const [enCours, demarrer] = useTransition();
  const router = useRouter();
  const validee = !apercu && (dejaValidee || retour?.ok);
  const complet = exercices.every((_, i) => String(reponses[i] ?? '').trim() !== '');

  // Se souvenir que la leçon a été lue (si l'enfant recharge la page)
  useEffect(() => { try { if (sessionStorage.getItem(cle)) setLu(true); } catch {} }, [cle]);

  function aLu() {
    setLu(true); setPhase('exercices');
    try { sessionStorage.setItem(cle, '1'); } catch {}
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function repondre(i, v) { setReponses({ ...reponses, [i]: v }); setRetour(null); }
  function verifier() {
    demarrer(async () => setRetour(await corrigerQuiz({ leconId, reponses: exercices.map((_, i) => reponses[i] ?? '') })));
  }
  function valider() {
    demarrer(async () => {
      const r = await validerEtape({ programmeId, enfantId, leconId, reponses: exercices.map((_, i) => reponses[i] ?? '') });
      setRetour(r);
      if (r.ok) router.refresh();
    });
  }

  return (
    <>
      <div role="tablist" aria-label="Déroulé de l'étape" className="etape-onglets">
        <button type="button" role="tab" aria-selected={phase === 'lecon'} className={phase === 'lecon' ? 'actif' : ''} onClick={() => setPhase('lecon')}>
          1. Je lis la leçon {lu && '✓'}
        </button>
        <button type="button" role="tab" aria-selected={phase === 'exercices'} className={phase === 'exercices' ? 'actif' : ''} disabled={!lu} onClick={() => setPhase('exercices')}>
          2. Je fais les exercices {validee ? '✓' : !lu && '· lis d\'abord la leçon'}
        </button>
      </div>

      {phase === 'lecon' ? (
        <>
          <article className="carte lecon">{children}</article>
          <div className="planning-actions">
            <button type="button" className="bouton" onClick={aLu}>J'ai lu la leçon : je passe aux exercices →</button>
          </div>
        </>
      ) : (
        <section className="carte quiz">
          <h2 style={{ fontSize: 22 }}>{exercices.length ? 'Les exercices' : 'Quand tu as fini'}</h2>
          {exercices.map((q, i) => q.choix ? (
            <fieldset key={i} disabled={validee}>
              <legend>{q.question}</legend>
              <div className="quiz-choix">
                {q.choix.map((c) => (
                  <button key={c} type="button" aria-pressed={reponses[i] === c} className={`quiz-option ${reponses[i] === c ? 'choisie' : ''}`} onClick={() => repondre(i, c)}>{c}</button>
                ))}
              </div>
            </fieldset>
          ) : (
            <div key={i} className="quiz-libre">
              <label htmlFor={`ex-${i}`}>{q.question}</label>
              <input id={`ex-${i}`} value={reponses[i] ?? ''} disabled={validee} autoComplete="off" spellCheck={false}
                onChange={(e) => repondre(i, e.target.value)} placeholder="Écris ta réponse" />
            </div>
          ))}
          <div className="planning-actions" style={{ alignItems: 'center' }}>
            {apercu && libre ? (
              <>
                {exercices.length > 0 && <button type="button" className="bouton" disabled={enCours || !complet} onClick={verifier}>Vérifier mes réponses</button>}
                {lienSuivante && <a href={lienSuivante} className="bouton bouton-contour">Étape suivante →</a>}
              </>
            ) : apercu ? (
              <p className="petit">Aperçu enseignante : la validation est réservée aux élèves.</p>
            ) : validee ? (
              <>
                <span className="bouton" style={{ background: 'var(--brique)' }}>Étape validée ✓</span>
                {lienSuivante && <a href={lienSuivante} className="bouton">Étape suivante →</a>}
              </>
            ) : (
              <button type="button" className="bouton" disabled={enCours || (exercices.length > 0 && !complet)} onClick={valider}>
                {exercices.length ? "Valider l'étape" : "J'ai terminé cette étape"}
              </button>
            )}
            {retour && <strong role="status" style={{ color: retour.ok ? 'var(--vert)' : 'var(--brique)' }}>{retour.message}</strong>}
          </div>
          {retour && <Recompense fautes={retour.fautes} total={retour.total} />}
          <button type="button" className="lien" onClick={() => setPhase('lecon')}>Relire la leçon</button>
        </section>
      )}
    </>
  );
}
