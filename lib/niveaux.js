export const NIVEAUX = [
  { code: 'CP', description: "Apprendre à lire et à écrire, découvrir les nombres.", age: '6-7 ans', fond: 'var(--corail)', texte: 'var(--titre)' },
  { code: 'CE1', description: "Lire avec aisance, écrire des phrases, calculer.", age: '7-8 ans', fond: 'var(--soleil)', texte: 'var(--titre)' },
  { code: 'CE2', description: "Consolider la lecture, la grammaire et les quatre opérations.", age: '8-9 ans', fond: 'var(--menthe)', texte: 'var(--titre)' },
  { code: 'CM1', description: "Comprendre des textes plus longs, découvrir les fractions.", age: '9-10 ans', fond: 'var(--vert)', texte: 'var(--blanc)' },
  { code: 'CM2', description: "Préparer l'entrée au collège en français et en mathématiques.", age: '10-11 ans', fond: 'var(--titre)', texte: 'var(--blanc)' },
];
export const rangNiveau = (n) => { const i = NIVEAUX.findIndex((x) => x.code === n); return i === -1 ? 99 : i; };
