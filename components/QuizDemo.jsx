'use client';

import { useState } from 'react';

const QUESTIONS = [
  { a: 7, b: 8, choix: [54, 56, 64] },
  { a: 7, b: 6, choix: [36, 42, 48] },
  { a: 7, b: 9, choix: [56, 63, 72] },
  { a: 7, b: 4, choix: [21, 28, 35] },
];

// Quiz de démonstration sur la table de 7 (rien n'est enregistré)
export default function QuizDemo() {
  const [n, setN] = useState(0);
  const [choisi, setChoisi] = useState(null);
  const [justes, setJustes] = useState(0);
  const fini = n >= QUESTIONS.length;
  const q = QUESTIONS[Math.min(n, QUESTIONS.length - 1)];
  const bonne = q.a * q.b;
  function choisir(c) {
    if (choisi !== null) return;
    setChoisi(c);
    if (c === bonne) setJustes((j) => j + 1);
  }
  function suivante() { setChoisi(null); setN((x) => x + 1); }
  return (
    <div className="r-appareil">
      <div className="r-quiz" aria-live="polite">
        <div className="r-quiz-tete"><strong>Mathématiques · CE2</strong><span>Quiz {Math.min(n + 1, QUESTIONS.length)} / {QUESTIONS.length}</span></div>
        <div className="r-quiz-barre"><span style={{ width: `${((fini ? QUESTIONS.length : n + (choisi !== null ? 1 : 0)) / QUESTIONS.length) * 100}%` }} /></div>
        {fini ? (
          <>
            <p className="r-quiz-question" style={{ fontSize: 32 }}>Bravo !</p>
            <p className="r-quiz-consigne">{justes} bonne{justes > 1 ? 's' : ''} réponse{justes > 1 ? 's' : ''} sur {QUESTIONS.length}.</p>
            <button type="button" className="r-bouton r-bouton-contour" style={{ marginTop: 18 }} onClick={() => { setN(0); setJustes(0); setChoisi(null); }}>Recommencer</button>
          </>
        ) : (
          <>
            <p className="r-quiz-consigne">Choisis le bon résultat.</p>
            <p className="r-quiz-question">{q.a} × {q.b} = ?</p>
            <div className="r-quiz-choix" role="radiogroup" aria-label="Réponses proposées">
              {q.choix.map((c) => (
                <button key={c} type="button" role="radio" aria-checked={choisi === c} onClick={() => choisir(c)}
                  className={choisi !== null && c === bonne ? 'bonne' : choisi === c ? 'fausse' : ''}>{c}</button>
              ))}
            </div>
            {choisi !== null && (
              <>
                <p className={`r-quiz-message ${choisi === bonne ? '' : 'faux'}`}>{choisi === bonne ? `Bravo ! ${q.a} × ${q.b} = ${bonne}.` : `Pas tout à fait : ${q.a} × ${q.b} = ${bonne}.`}</p>
                <button type="button" className="r-bouton" style={{ marginTop: 14 }} onClick={suivante}>{n === QUESTIONS.length - 1 ? 'Voir mon résultat' : 'Question suivante'}</button>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
