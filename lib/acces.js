// Accès libre aux programmes (temporaire) : tout le monde peut lire les leçons et faire les quiz,
// sans compte. Pour revenir à l'accès réservé, ajouter PROGRAMMES_OUVERTS=non dans Netlify.
export const PROGRAMMES_OUVERTS = process.env.PROGRAMMES_OUVERTS !== 'non';
