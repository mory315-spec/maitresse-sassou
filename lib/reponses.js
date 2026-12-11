// Compare une réponse écrite par l'enfant à la bonne réponse : sans tenir compte des majuscules,
// des espaces en trop, de la ponctuation finale ni du type d'apostrophe. Les accents comptent.
export function normaliser(t) {
  return String(t ?? '').toLowerCase().replace(/[’`]/g, "'")
    .replace(/(\d)[\s\u00a0\u202f]+(?=\d)/g, '$1') // « 5 000 » = « 5000 »
    .replace(/\s+/g, ' ').replace(/(?<=\S)[\s.!?;:]+$/g, '').trim();
}
export const reponseJuste = (donnee, bonne) => normaliser(donnee) === normaliser(bonne);
