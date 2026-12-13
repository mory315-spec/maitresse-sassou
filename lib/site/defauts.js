import { ACCUEIL_REFONTE, COURS_REFONTE, APROPOS_REFONTE, BOUTIQUE_REFONTE, THEME_REFONTE } from './refonte-pages';
// Réglages du site (façon Shopify) : types de sections, champs modifiables et contenu par défaut.
// Partagé entre le site, l'aperçu et l'éditeur du back-office (aucun code serveur ici).

export const COULEURS = {
  corail: { nom: 'Corail', css: 'var(--corail)' },
  soleil: { nom: 'Jaune soleil', css: 'var(--soleil)' },
  menthe: { nom: 'Menthe', css: 'var(--menthe)' },
  vert: { nom: 'Vert', css: 'var(--vert)' },
  titre: { nom: 'Bleu nuit', css: 'var(--titre)' },
};
export const FONDS = {
  aucun: { nom: 'Aucun (crème)', css: 'transparent' },
  peche: { nom: 'Pêche', css: 'var(--peche)' },
  menthe_clair: { nom: 'Menthe claire', css: 'var(--menthe-clair)' },
  jaune: { nom: 'Jaune', css: 'var(--jaune)' },
  blanc: { nom: 'Blanc', css: '#FFFFFF' },
  vert: { nom: 'Vert (texte blanc)', css: 'var(--vert)', sombre: true },
};
// Couleurs des cartes « accompagnement » (icône, pastille, texte de la pastille)
export const TEINTES = {
  corail: { nom: 'Corail', fond: '#F0876A', pastille: '#FBE0D6', texte: '#8A3B2F' },
  jaune: { nom: 'Jaune', fond: '#F5C64E', pastille: '#FCF0CC', texte: '#7A5A12' },
  menthe: { nom: 'Menthe', fond: '#8ED3B0', pastille: '#DDF1E6', texte: '#1F6E55' },
  vert: { nom: 'Vert', fond: '#2F7D6D', pastille: '#DDEDE5', texte: '#1F5D50' },
  bleu: { nom: 'Bleu', fond: '#6FA8C8', pastille: '#DCEBF3', texte: '#24506A' },
};
export const ICONES = {
  crayon: 'Crayon', livre: 'Livre', toque: 'Toque', casque: 'Casque', etoile: 'Étoile', globe: 'Globe', calcul: 'Calcul', coeur: 'Cœur', telephone: 'Téléphone',
};
export const PAGES_SITE = ['/', '/sassouschool', '/boutique', '/services', '/a-propos', '/avis', '/programmes', '/appel-decouverte', '/contact', '/connexion', '/inscription', '/ecole', '/#avis', '/#faq', '/#services'];

const f = (cle, type, label, extra = {}) => ({ cle, type, label, ...extra });
const FOND = f('fond', 'fond', 'Couleur de fond');
const BOUTON = (n, label) => [f(`bouton${n}_texte`, 'texte', `${label} : texte`), f(`bouton${n}_lien`, 'lien', `${label} : lien`)];

export const TYPES = {
  entete_page: {
    nom: 'En-tête centré', icone: '🏷️',
    champs: [f('surtitre', 'texte', 'Surtitre'), f('titre', 'titre', 'Titre'), f('texte', 'texte_long', 'Texte'), FOND],
    bloc: { nom: 'Bouton', champs: [f('texte', 'texte', 'Texte'), f('lien', 'lien', 'Lien'), f('style', 'choix', 'Style', { options: { plein: 'Plein', contour: 'Contour' } })] },
  },
  appel_final: {
    nom: 'Appel final', icone: '📣',
    champs: [f('titre', 'titre', 'Titre'), f('texte', 'texte_long', 'Texte'), FOND],
    bloc: { nom: 'Bouton', champs: [f('texte', 'texte', 'Texte'), f('lien', 'lien', 'Lien'), f('style', 'choix', 'Style', { options: { plein: 'Plein', contour: 'Contour' } })] },
  },
  heros2: {
    nom: 'Bannière avec chiffres', icone: '🖼️',
    champs: [f('surtitre', 'texte', 'Surtitre'), f('titre', 'titre', 'Titre'), f('texte', 'texte_long', 'Texte (une ligne vide entre deux paragraphes)'),
      ...BOUTON(1, 'Bouton principal'), ...BOUTON(2, 'Bouton secondaire'), f('image', 'image', 'Photo'), f('image_alt', 'texte', 'Description de la photo'),
      f('chiffres', 'lignes', 'Bandeau de chiffres (une ligne par chiffre, {lecons} = nombre de leçons)')],
  },
  matieres: {
    nom: 'Cartes à bandeau', icone: '🗂️',
    champs: [f('titre', 'titre', 'Titre'), f('sous_titre', 'texte', 'Sous-titre'), f('colonnes', 'choix', 'Colonnes', { options: { 3: '3', 2: '2', 4: '4' } }), FOND],
    bloc: { nom: 'Carte', champs: [f('titre', 'texte', 'Titre'), f('glyphe', 'texte', 'Symbole à droite (Aa, ×÷, Hi!…)'), f('texte', 'texte_long', 'Texte'), f('couleur', 'couleur', 'Couleur du bandeau'), f('badge', 'texte', 'Badge (ex. Bientôt disponible)')] },
  },
  etapes: {
    nom: 'Étapes numérotées', icone: '🔢',
    champs: [f('titre', 'titre', 'Titre'), f('lien_texte', 'texte', 'Lien : texte'), f('lien', 'lien', 'Lien : adresse'), f('ancre', 'texte', 'Ancre (pour les liens #…)'), FOND],
    bloc: { nom: 'Étape', champs: [f('titre', 'texte', 'Titre'), f('texte', 'texte_long', 'Texte'), f('couleur', 'couleur', 'Couleur du rond')] },
  },
  niveaux: {
    nom: 'Programmes par classe', icone: '📚',
    champs: [f('titre', 'titre', 'Titre'), f('sous_titre', 'texte', 'Sous-titre'), f('desc_CP', 'texte', 'Texte CP'), f('desc_CE1', 'texte', 'Texte CE1'), f('desc_CE2', 'texte', 'Texte CE2'), f('desc_CM1', 'texte', 'Texte CM1'), f('desc_CM2', 'texte', 'Texte CM2'), f('lien_texte', 'texte', 'Texte du lien'), FOND],
    aide: 'Le nombre de leçons et de matières est calculé automatiquement.',
  },
  apercu_quiz: {
    nom: 'Aperçu d’un quiz', icone: '📱',
    champs: [f('surtitre', 'texte', 'Surtitre'), f('titre', 'titre', 'Titre'), f('texte', 'texte_long', 'Texte'), ...BOUTON(1, 'Bouton'),
      f('matiere', 'texte', 'En-tête du quiz'), f('compteur', 'texte', 'Compteur (ex. Quiz 1 / 4)'), f('consigne', 'texte', 'Consigne'), f('question', 'texte', 'Question'),
      f('choix', 'lignes', 'Réponses proposées (une par ligne)'), f('bonne', 'texte', 'Bonne réponse'), f('message', 'texte', 'Message affiché'), FOND],
  },
  avantages: {
    nom: 'Liste d’avantages', icone: '✅',
    champs: [f('titre', 'titre', 'Titre'), FOND],
    bloc: { nom: 'Avantage', champs: [f('titre', 'texte', 'Titre'), f('texte', 'texte_long', 'Texte')] },
  },
  boutique_selection: {
    nom: 'Sélection de livrets', icone: '📘',
    champs: [f('surtitre', 'texte', 'Surtitre'), f('titre', 'titre', 'Titre'), f('texte', 'texte_long', 'Texte'), ...BOUTON(1, 'Bouton'), f('lien_texte', 'texte', 'Lien : texte'), f('lien', 'lien', 'Lien : adresse'),
      f('livrets', 'lignes', 'Livrets affichés (un identifiant par ligne, ex. francais-1)'), FOND],
  },
  presentation: {
    nom: 'Présentation', icone: '👩‍🏫',
    champs: [f('image', 'image', 'Image'), f('forme', 'choix', "Forme de l'image", { options: { rond: 'Ronde', arche: 'Arche' } }), f('titre', 'titre', 'Titre'), f('sous_titre', 'texte', 'Sous-titre'),
      f('texte', 'texte_long', 'Texte (une ligne vide entre deux paragraphes)'), f('citation', 'texte_long', 'Phrase en gras'), f('lien_texte', 'texte', 'Lien : texte'), f('lien', 'lien', 'Lien : adresse'), FOND],
  },
  avis_extraits: {
    nom: 'Extraits d’avis', icone: '⭐',
    champs: [f('titre', 'titre', 'Titre'), f('precision', 'texte', 'Précision après la note'), f('lien_texte', 'texte', 'Lien : texte'), f('lien', 'lien', 'Lien : adresse'), FOND],
    bloc: { nom: 'Extrait', champs: [f('prenom', 'texte', 'Prénom'), f('extrait', 'texte_long', 'Extrait (recopié mot pour mot d’un avis réel)')] },
    aide: 'La note et le nombre d’avis sont calculés à partir des avis réels.',
  },
  encart: {
    nom: 'Encart avec bouton', icone: '📣',
    champs: [f('titre', 'titre', 'Titre'), f('taille', 'choix', 'Taille du titre', { options: { petit: 'Petit', grand: 'Grand' } }), f('texte', 'texte_long', 'Texte'), ...BOUTON(1, 'Bouton'),
      f('bouton1_style', 'choix', 'Style du bouton', { options: { contour: 'Contour', plein: 'Plein' } }), FOND],
  },
  cartes_image: {
    nom: 'Cartes illustrées', icone: '🦊',
    champs: [FOND],
    bloc: { nom: 'Carte', champs: [f('image', 'image', 'Illustration'), f('titre', 'texte', 'Titre'), f('texte', 'texte_long', 'Texte'), f('couleur', 'couleur', 'Couleur du bandeau')] },
  },
  bandeau: {
    nom: 'En-tête de page', icone: '🏷️',
    champs: [f('surtitre', 'texte', 'Surtitre'), f('titre', 'titre', 'Titre'), f('texte', 'texte_long', 'Texte'),
      f('points', 'lignes', 'Pastilles (une par ligne, {lecons} = nombre de leçons)'), f('alignement', 'choix', 'Alignement', { options: { gauche: 'À gauche', centre: 'Centré' } }), FOND],
    bloc: { nom: 'Bouton', champs: [f('texte', 'texte', 'Texte'), f('lien', 'lien', 'Lien'), f('style', 'choix', 'Style', { options: { plein: 'Plein', contour: 'Contour' } })] },
  },
  services_detail: {
    nom: 'Détail des services', icone: '🧑‍🏫',
    champs: [f('titre_pour_qui', 'texte', 'Titre de la 1re colonne'), f('titre_contenu', 'texte', 'Titre de la 2e colonne'), FOND],
    bloc: { nom: 'Service', champs: [f('ancre', 'texte', 'Ancre (pour les liens #…)'), f('titre', 'texte', 'Titre'), f('intro', 'texte_long', 'Introduction'),
      f('pour_qui', 'lignes', '1re colonne (une ligne par point)'), f('contenu', 'lignes', '2e colonne (une ligne par point)'), f('couleur', 'couleur', 'Couleur du bandeau'),
      f('bouton_texte', 'texte', 'Bouton : texte'), f('bouton_lien', 'lien', 'Bouton : lien')] },
  },
  contenu_page: {
    nom: 'Contenu de la page', icone: '📦', fixe: true,
    champs: [],
    aide: 'Cette partie est gérée automatiquement par le site (catalogue, formulaire, réservation, liste…). Tu peux la déplacer ou la masquer, et ajouter tes propres sections autour.',
  },
  heros: {
    nom: 'Bannière principale', icone: '🖼️',
    champs: [f('surtitre', 'texte', 'Surtitre'), f('titre', 'titre', 'Titre'), f('texte', 'texte_long', 'Texte'),
      ...BOUTON(1, 'Bouton principal'), ...BOUTON(2, 'Bouton secondaire'),
      f('image', 'image', 'Image'), f('image_alt', 'texte', "Description de l'image (accessibilité)"), FOND],
  },
  cartes: {
    nom: 'Cartes', icone: '🗂️',
    champs: [f('titre', 'titre', 'Titre'), f('sous_titre', 'texte', 'Sous-titre'), f('bandeau', 'case', 'Bandeau de couleur en haut des cartes'), FOND],
    bloc: { nom: 'Carte', champs: [f('emoji', 'texte', 'Emoji ou numéro (facultatif)'), f('surtitre', 'texte', 'Surtitre (facultatif)'), f('titre', 'texte', 'Titre'), f('prix', 'texte', 'Prix (facultatif)'),
      f('texte', 'texte_long', 'Texte'), f('points', 'lignes', 'Liste à puces (une par ligne)'), f('couleur', 'couleur', 'Couleur du bandeau'),
      f('bouton_texte', 'texte', 'Bouton : texte'), f('bouton_lien', 'lien', 'Bouton : lien'), f('bouton_style', 'choix', 'Style du bouton', { options: { plein: 'Plein', contour: 'Contour' } })] },
  },
  texte_image: {
    nom: 'Image avec texte', icone: '🧩',
    champs: [f('surtitre', 'texte', 'Surtitre'), f('image', 'image', 'Image'), f('forme', 'choix', "Forme de l'image", { options: { rond: 'Ronde', arrondi: 'Coins arrondis', arche: 'Arche' } }),
      f('position', 'choix', "Position de l'image", { options: { gauche: 'À gauche', droite: 'À droite' } }),
      f('titre', 'titre', 'Titre'), f('texte', 'texte_long', 'Texte (laisse une ligne vide entre deux paragraphes)'), ...BOUTON(1, 'Bouton'), FOND],
  },
  accompagnements: {
    nom: 'Accompagnements', icone: '🦊',
    champs: [f('surtitre', 'texte', 'Surtitre'), f('titre', 'titre', 'Titre (les mots en **gras** sont soulignés)'), f('texte', 'texte_long', 'Introduction'), FOND],
    bloc: { nom: 'Accompagnement', champs: [f('image', 'image', 'Illustration'), f('titre', 'texte', 'Titre'), f('texte', 'texte_long', 'Texte'),
      f('icone', 'icone', 'Icône'), f('teinte', 'teinte', 'Couleur'), f('pastille', 'texte', 'Pastille'), f('bouton_texte', 'texte', 'Bouton : texte'), f('bouton_lien', 'lien', 'Bouton : lien')] },
  },
  avis: {
    nom: 'Avis des parents', icone: '⭐',
    champs: [f('titre', 'titre', 'Titre'), f('afficher_note', 'case', 'Afficher la note moyenne'), f('afficher_trustpilot', 'case', 'Afficher le bloc Trustpilot'), FOND],
    aide: 'Les avis eux-mêmes se gèrent dans l’onglet Avis.',
  },
  programmes: {
    nom: 'Programmes du CP au CM2', icone: '📚',
    champs: [f('titre', 'titre', 'Titre'), f('texte', 'texte_long', 'Texte'), ...BOUTON(1, 'Bouton'), FOND],
    aide: 'Les cartes CP à CM2 viennent des programmes publiés.',
  },
  livrets: {
    nom: 'Livrets', icone: '📘',
    champs: [f('titre', 'titre', 'Titre'), f('texte', 'texte_long', 'Texte'), ...BOUTON(1, 'Bouton'),
      f('image1', 'image', 'Couverture 1'), f('image2', 'image', 'Couverture 2'), f('image3', 'image', 'Couverture 3'),
      f('carte_titre', 'texte', 'Titre de la carte'), f('carte_texte', 'texte', 'Texte de la carte'), f('lien', 'lien', 'Lien de la carte'), FOND],
  },
  offres: {
    nom: 'Offres', icone: '💳',
    champs: [f('titre', 'titre', 'Titre'), FOND],
    bloc: { nom: 'Offre', champs: [f('titre', 'texte', 'Titre'), f('prix', 'texte', 'Prix'), f('texte', 'texte_long', 'Texte'), f('couleur', 'couleur', 'Couleur du bandeau'),
      f('bouton_texte', 'texte', 'Bouton : texte'), f('bouton_lien', 'lien', 'Bouton : lien'), f('bouton_style', 'choix', 'Style du bouton', { options: { plein: 'Plein', contour: 'Contour' } })] },
  },
  faq: {
    nom: 'Questions fréquentes', icone: '❓',
    champs: [f('titre', 'titre', 'Titre'), f('colonnes', 'choix', 'Colonnes', { options: { 1: '1', 2: '2' } }), FOND],
    bloc: { nom: 'Question', champs: [f('question', 'texte', 'Question'), f('reponse', 'texte_long', 'Réponse')] },
  },
  appel: {
    nom: 'Appel à l’action', icone: '📣',
    champs: [f('titre', 'titre', 'Titre'), f('texte', 'texte_long', 'Texte'), FOND],
    bloc: { nom: 'Bouton', champs: [f('texte', 'texte', 'Texte'), f('lien', 'lien', 'Lien'), f('style', 'choix', 'Style', { options: { plein: 'Plein', contour: 'Contour' } })] },
  },
  texte: {
    nom: 'Texte enrichi', icone: '📝',
    champs: [f('titre', 'titre', 'Titre'), f('texte', 'texte_long', 'Texte'), ...BOUTON(1, 'Bouton'), f('alignement', 'choix', 'Alignement', { options: { centre: 'Centré', gauche: 'À gauche' } }), FOND],
  },
  image: {
    nom: 'Grande image', icone: '🌄',
    champs: [f('image', 'image', 'Image'), f('image_alt', 'texte', "Description de l'image"), f('lien', 'lien', 'Lien (facultatif)'), f('largeur', 'choix', 'Largeur', { options: { page: 'Largeur de la page', pleine: "Tout l'écran" } })],
  },
};

let compteur = 0;
export const nouvelId = (p = 's') => `${p}${Date.now().toString(36)}${(compteur++).toString(36)}${Math.random().toString(36).slice(2, 6)}`;

export function sectionVide(type) {
  const t = TYPES[type];
  const reglages = { fond: 'aucun' };
  for (const c of t.champs) if (!(c.cle in reglages)) reglages[c.cle] = c.type === 'case' ? true : c.type === 'choix' ? Object.keys(c.options)[0] : '';
  if (type === 'texte') Object.assign(reglages, { titre: 'Un titre **important**', texte: 'Écris ici ton texte.', alignement: 'centre' });
  if (type === 'texte_image') Object.assign(reglages, { titre: 'Un titre **important**', texte: 'Écris ici ton texte.', image: '/sassou.jpg', forme: 'arrondi', position: 'gauche' });
  if (type === 'image') Object.assign(reglages, { image: '/sassou-classe-ia.jpg', largeur: 'page' });
  return { id: nouvelId(), type, visible: true, reglages, blocs: t.bloc ? [blocVide(type)] : [] };
}
export function blocVide(type) {
  const b = { id: nouvelId('b') };
  for (const c of TYPES[type].bloc.champs) b[c.cle] = c.type === 'couleur' ? 'vert' : c.type === 'teinte' ? 'vert' : c.type === 'icone' ? 'etoile' : c.type === 'choix' ? Object.keys(c.options)[0] : c.type === 'lignes' ? '' : '';
  if ('titre' in b) b.titre = 'Nouveau';
  if ('question' in b) b.question = 'Nouvelle question ?';
  if ('texte' in b && type === 'appel') b.texte = 'Nouveau bouton';
  return b;
}

const S = (id, type, reglages, blocs = []) => ({ id, type, visible: true, reglages, blocs: blocs.map((b, i) => ({ id: `${id}-${i}`, ...b })) });

export const ACCUEIL_DEFAUT = [
  S('heros', 'heros', {
    surtitre: 'LA MAÎTRESSE DES ENFANTS DU MONDE',
    titre: "Où qu'il vive dans le monde, ton enfant peut **réussir à l'école**.",
    texte: "Des cours particuliers en ligne de français, d'anglais, d'arabe et de mathématiques, des livrets d'apprentissage et des programmes du CP au CM2, quel que soit le système scolaire de ton enfant.",
    bouton1_texte: 'Découvrir SassouSchool', bouton1_lien: '/sassouschool',
    bouton2_texte: 'Réserver un appel gratuit (15 min)', bouton2_lien: '/appel-decouverte',
    image: '/sassou.jpg', image_alt: 'Maîtresse Sassou travaillant sur son ordinateur', fond: 'aucun',
  }),
  S('inquietudes', 'cartes', { titre: "Tu te reconnais dans **l'une de ces inquiétudes** ?", sous_titre: '', fond: 'peche' }, [
    { titre: 'Le français', couleur: 'corail', texte: "Tu as peur que ton enfant prenne du retard en français parce qu'il ne le pratique plus assez à l'école.", points: '' },
    { titre: "L'intégration", couleur: 'menthe', texte: "Tu crains qu'il ait du mal à s'intégrer dans une nouvelle école, une nouvelle langue et une nouvelle culture.", points: '' },
    { titre: 'Les systèmes scolaires', couleur: 'soleil', texte: "Tu as peur qu'il se perde entre plusieurs langues et plusieurs systèmes scolaires différents.", points: '' },
  ]),
  S('apropos', 'texte_image', {
    image: '/sassou-classe-ia.jpg', forme: 'rond', position: 'gauche', titre: "Moi, c'est **Maîtresse Sassou**.",
    texte: "Je suis enseignante, spécialisée dans la scolarité des enfants français expatriés en milieu international, et je suis moi-même maman expatriée depuis plusieurs années.\n\nJe connais bien cette réalité, parce que je vois ces situations chaque jour : entre plusieurs langues, plusieurs systèmes scolaires et plusieurs cultures, les enfants peuvent vite se sentir en difficulté.",
    bouton1_texte: '', bouton1_lien: '', fond: 'aucun',
  }),
  S('accompagnements', 'accompagnements', {
    surtitre: 'Nos accompagnements', titre: 'Un accompagnement complet pour la **réussite** de ton enfant',
    texte: "Cours particuliers, apprentissage de la lecture et de l'écriture, soutien scolaire et anglais : des solutions adaptées à chaque besoin, du CP au CM2.", fond: 'aucun',
  }, [
    { image: '/accompagnements/ecriture.jpg', titre: "Apprentissage de l'écriture", texte: "Pour l'enfant qui n'a pas encore appris à écrire ou qui a des difficultés, en cursive ou en script.", icone: 'crayon', teinte: 'corail', pastille: 'Cours particulier en ligne', bouton_texte: 'Demander un appel gratuit (15 min) →', bouton_lien: '/appel-decouverte' },
    { image: '/accompagnements/lecture.jpg', titre: 'Apprentissage de la lecture', texte: "Pour l'enfant qui n'a pas encore appris à lire ou qui a des difficultés, avec la méthode Apili.", icone: 'livre', teinte: 'jaune', pastille: 'Cours particulier en ligne', bouton_texte: 'Demander un appel gratuit (15 min) →', bouton_lien: '/appel-decouverte' },
    { image: '/accompagnements/soutien.jpg', titre: 'Soutien scolaire', texte: "Pour les élèves du CP au CM2, en lien avec ce qu'ils travaillent en classe.", icone: 'toque', teinte: 'menthe', pastille: 'Cours particulier en ligne', bouton_texte: 'Demander un appel gratuit (15 min) →', bouton_lien: '/appel-decouverte' },
    { image: '/accompagnements/anglais.jpg', titre: 'Apprendre à lire en anglais', texte: "Pour l'enfant qui débute en lecture en anglais ou qui veut se renforcer.", icone: 'casque', teinte: 'vert', pastille: 'Cours particulier en ligne', bouton_texte: 'Demander un appel gratuit (15 min) →', bouton_lien: '/appel-decouverte' },
  ]),
  S('avis', 'avis', { titre: 'Ils me font **confiance**', afficher_note: true, afficher_trustpilot: true, fond: 'menthe_clair' }),
  S('programmes', 'programmes', {
    titre: 'Mes **programmes**, du CP au CM2',
    texte: 'Ton enfant suit le programme de sa classe, à son rythme : une leçon à lire, puis un petit quiz pour valider chaque étape et débloquer la suivante.',
    bouton1_texte: 'Découvrir tous les programmes', bouton1_lien: '/programmes', fond: 'aucun',
  }),
  S('livrets', 'livrets', {
    titre: "Des **livrets d'apprentissage** pour progresser",
    texte: 'Des livrets pédagogiques du CP au CE2, à retrouver dans la boutique. Le CM1 et le CM2 arrivent bientôt.',
    bouton1_texte: 'Voir les livrets', bouton1_lien: '/boutique',
    image1: '/livrets/couverture-cp-francais-1.jpg', image2: '/livrets/couverture-cp-maths-1.jpg', image3: '/livrets/couverture-cp-anglais.jpg',
    carte_titre: 'Les livrets de Maîtresse Sassou', carte_texte: 'Français, mathématiques et anglais, à imprimer à la maison.', lien: '/boutique', fond: 'peche',
  }),
  S('pourquoi', 'cartes', { titre: 'Pourquoi choisir **mon accompagnement** ?', sous_titre: 'Une expertise dédiée aux enfants expatriés.', fond: 'menthe_clair' }, [
    { titre: 'Tous les systèmes scolaires', couleur: 'corail', texte: '', points: 'Écoles françaises\nÉcoles britanniques\nÉcoles bilingues et trilingues' },
    { titre: "Chaque enfant tel qu'il est", couleur: 'soleil', texte: '', points: 'Enfants à haut potentiel (HPI, HPE)\nEnfants avec un TDAH\nEnfants avec des troubles dys' },
    { titre: 'Quatre matières', couleur: 'vert', texte: '', points: 'Français\nAnglais\nArabe\nMathématiques' },
  ]),
  S('offres', 'offres', { titre: 'Un accompagnement **adapté à ton enfant**', fond: 'aucun' }, [
    { titre: 'Appel découverte', prix: 'Gratuit', texte: '15 minutes pour échanger sur les besoins de ton enfant.', couleur: 'menthe', bouton_texte: 'Réserver un appel gratuit', bouton_lien: '/appel-decouverte', bouton_style: 'plein' },
    { titre: 'Cours particulier en ligne', prix: 'Sur mesure', texte: '45 minutes de cours individuel en ligne. Le tarif est défini ensemble au téléphone, selon les besoins de ton enfant et le nombre de séances.', couleur: 'soleil', bouton_texte: "Réserver l'appel gratuit", bouton_lien: '/appel-decouverte', bouton_style: 'contour' },
  ]),
  S('faq', 'faq', { titre: 'Tes **questions fréquentes**', fond: 'menthe_clair' }, [
    { question: 'Comment se déroule un cours en ligne ?', reponse: "Le cours dure 45 minutes, en direct sur Zoom, en tête-à-tête avec ton enfant. Tu reçois le lien de connexion par e-mail avant la séance." },
    { question: 'Mon enfant est dans une école britannique, est-ce adapté ?', reponse: "Oui. J'accompagne les enfants scolarisés dans les écoles françaises, britanniques, bilingues et trilingues, et j'adapte le travail à ce qu'ils font en classe." },
    { question: 'Quel matériel faut-il prévoir ?', reponse: "Un ordinateur ou une tablette avec une caméra et un micro, une connexion internet, et de quoi écrire : un cahier, un crayon et une gomme." },
    { question: 'Comment suivre les progrès de mon enfant ?', reponse: "Après chaque séance, je te fais un court bilan et je te conseille des exercices pour la semaine. Dans les programmes, ton enfant voit les étapes qu'il a terminées." },
    { question: 'Est-il possible de déplacer une séance ?', reponse: "Oui. Préviens-moi le plus tôt possible par WhatsApp ou par e-mail, et nous choisissons ensemble un autre créneau." },
    { question: 'Comment fonctionnent les programmes et les livrets ?', reponse: "Les programmes se suivent en ligne : ton enfant lit une leçon, puis fait un petit quiz pour passer à l'étape suivante. Les livrets sont des PDF illustrés à imprimer, avec les exercices et les corrigés." },
  ]),
  S('contact', 'appel', {
    titre: 'Dans quel **pays** vis-tu, et quel est le plus grand **défi** scolaire de ton enfant ?',
    texte: "Écris-moi : je te réponds personnellement et je te dis comment je peux t'aider.", fond: 'jaune',
  }, [
    { texte: 'Écrire sur WhatsApp', lien: 'https://wa.me/33745339961', style: 'plein' },
    { texte: 'contact@maitresse-sassou.com', lien: 'mailto:contact@maitresse-sassou.com', style: 'contour' },
    { texte: 'Formulaire de contact', lien: '/contact', style: 'contour' },
  ]),
];

const APPEL = '/appel-decouverte';
const B = (texte, lien, style = 'plein') => ({ texte, lien, style });
const C = (o) => ({ emoji: '', surtitre: '', titre: '', prix: '', texte: '', points: '', couleur: 'vert', bouton_texte: '', bouton_lien: '', bouton_style: 'plein', ...o });
const CONTENU = (id) => S(id, 'contenu_page', {});

export const PAGES = {
  accueil: { nom: 'Accueil', chemin: '/', icone: '🏠' },
  services: { nom: 'Services', chemin: '/services', icone: '🧑‍🏫' },
  'a-propos': { nom: 'À propos', chemin: '/a-propos', icone: '👩‍🏫' },
  sassouschool: { nom: 'SassouSchool', chemin: '/sassouschool', icone: '🎓' },
  boutique: { nom: 'Boutique', chemin: '/boutique', icone: '🛍️' },
  programmes: { nom: 'Programmes', chemin: '/programmes', icone: '📚' },
  avis: { nom: 'Avis', chemin: '/avis', icone: '⭐' },
  contact: { nom: 'Contact', chemin: '/contact', icone: '✉️' },
  'appel-decouverte': { nom: 'Appel découverte', chemin: '/appel-decouverte', icone: '📞' },
};

export const PAGES_DEFAUT = {
  accueil: ACCUEIL_DEFAUT,
  services: [
    S('services-entete', 'bandeau', { surtitre: 'MES SERVICES', titre: 'Des cours particuliers en ligne, **adaptés à ton enfant**',
      texte: "J'accompagne les enfants français expatriés en français, en anglais, en arabe et en mathématiques, quel que soit leur système scolaire. Chaque accompagnement est construit sur mesure, après un premier échange avec toi.", points: '', alignement: 'gauche', fond: 'menthe_clair' },
      [B("Apprentissage de l'écriture", '#ecriture', 'contour'), B('Apprentissage de la lecture', '#lecture', 'contour'), B('Soutien scolaire', '#soutien', 'contour'), B('Apprendre à lire en anglais', '#anglais', 'contour')]),
    S('services-detail', 'services_detail', { titre_pour_qui: 'Pour qui ?', titre_contenu: 'Ce que nous travaillons', fond: 'aucun' }, [
      { ancre: 'ecriture', titre: "Apprentissage de l'écriture", couleur: 'corail', intro: "Pour l'enfant qui n'a pas encore appris à écrire ou qui a des difficultés, en cursive ou en script.",
        pour_qui: "L'enfant qui commence à écrire\nL'enfant dont l'écriture est difficile à lire ou très lente\nL'enfant qui doit passer du script à la cursive, ou l'inverse",
        contenu: "La bonne tenue du crayon et la position\nLe tracé des lettres, puis leurs liaisons\nLa copie de mots, puis de phrases\nL'écriture de petites phrases en autonomie", bouton_texte: 'Réserver un appel gratuit de 15 min', bouton_lien: APPEL },
      { ancre: 'lecture', titre: 'Apprentissage de la lecture', couleur: 'soleil', intro: "Pour l'enfant qui n'a pas encore appris à lire ou qui a des difficultés, avec la méthode Apili.",
        pour_qui: "L'enfant qui découvre les lettres et les sons\nL'enfant qui déchiffre encore lentement\nL'enfant qui lit mais comprend mal ce qu'il lit",
        contenu: 'Les lettres et les sons\nLes syllabes, puis les mots\nLa lecture de phrases et de petits textes\nLa compréhension de ce qui a été lu', bouton_texte: 'Réserver un appel gratuit de 15 min', bouton_lien: APPEL },
      { ancre: 'soutien', titre: 'Soutien scolaire', couleur: 'menthe', intro: "Pour les élèves du CP au CM2, en lien avec ce qu'ils travaillent en classe.",
        pour_qui: "Les élèves du CP au CM2\nLes enfants scolarisés dans une école française, britannique, bilingue ou trilingue\nL'enfant qui a besoin de reprendre une notion ou de prendre de l'avance",
        contenu: "Le français : grammaire, conjugaison, orthographe et lecture\nLes mathématiques : nombres, calcul, problèmes et géométrie\nL'aide aux devoirs et la révision des leçons\nLa méthode de travail et la confiance en soi", bouton_texte: 'Réserver un appel gratuit de 15 min', bouton_lien: APPEL },
      { ancre: 'anglais', titre: 'Apprendre à lire en anglais', couleur: 'vert', intro: "Pour l'enfant qui débute en lecture en anglais ou qui veut se renforcer.",
        pour_qui: "L'enfant qui entre dans une école anglophone\nL'enfant qui parle anglais mais ne sait pas encore le lire\nL'enfant qui veut gagner en aisance",
        contenu: "Les sons de l'anglais (phonics)\nLes mots fréquents à reconnaître\nLa lecture de phrases et de petites histoires\nLe vocabulaire du quotidien et de l'école", bouton_texte: 'Réserver un appel gratuit de 15 min', bouton_lien: APPEL },
    ]),
    S('services-deroule', 'cartes', { titre: "Comment se passe **l'accompagnement** ?", sous_titre: '', bandeau: false, fond: 'peche' }, [
      C({ surtitre: 'ÉTAPE 1', titre: "L'appel découverte", texte: "On échange 15 minutes au téléphone, gratuitement. Tu me parles de ton enfant, de son école et de ses difficultés. Nous définissons ensemble le rythme des séances et le tarif." }),
      C({ surtitre: 'ÉTAPE 2', titre: 'Les séances', texte: "Chaque séance dure 45 minutes, en direct sur Zoom, en tête-à-tête avec ton enfant. Tu reçois le lien de connexion par e-mail avant la séance." }),
      C({ surtitre: 'ÉTAPE 3', titre: 'Le suivi', texte: "Après chaque séance, je te fais un court bilan et je te conseille des exercices pour la semaine." }),
      C({ titre: 'Le matériel', texte: "Un ordinateur ou une tablette avec une caméra et un micro, une connexion internet, et de quoi écrire : un cahier, un crayon et une gomme." }),
    ]),
    S('services-tarifs', 'cartes', { titre: 'Les **tarifs**', sous_titre: '', bandeau: true, fond: 'aucun' }, [
      C({ titre: 'Appel découverte', prix: 'Gratuit', couleur: 'menthe', texte: '15 minutes au téléphone pour faire connaissance et parler des besoins de ton enfant.', bouton_texte: 'Réserver', bouton_lien: APPEL }),
      C({ titre: 'Cours particulier en ligne', prix: 'Sur mesure', couleur: 'soleil', texte: '45 minutes de cours individuel en ligne. Le tarif est défini ensemble au téléphone, selon les besoins de ton enfant et le nombre de séances.', bouton_texte: "Réserver l'appel gratuit", bouton_lien: APPEL, bouton_style: 'contour' }),
      C({ titre: 'Livrets et programmes', prix: 'Dès 9,90 €', couleur: 'corail', texte: 'Des livrets PDF illustrés à imprimer, et des programmes en ligne du CP au CM2.', bouton_texte: 'Les livrets', bouton_lien: '/boutique', bouton_style: 'contour' }),
    ]),
  ],
  'a-propos': [
    S('apropos-intro', 'texte_image', { surtitre: 'À PROPOS', image: '/sassou-classe-ia.jpg', forme: 'rond', position: 'gauche', titre: "Moi, c'est **Maîtresse Sassou**.",
      texte: "Je suis enseignante, spécialisée dans la scolarité des enfants français expatriés en milieu international, et je suis moi-même maman expatriée depuis plusieurs années.\n\nJe connais bien cette réalité, parce que je vois ces situations chaque jour : entre plusieurs langues, plusieurs systèmes scolaires et plusieurs cultures, les enfants peuvent vite se sentir en difficulté.\n\nMon objectif est simple : que ton enfant reprenne confiance en lui et réussisse à l'école, où qu'il vive dans le monde.",
      bouton1_texte: '', bouton1_lien: '', fond: 'aucun' }),
    S('apropos-facon', 'cartes', { titre: "Ma façon **d'enseigner**", sous_titre: '', bandeau: false, fond: 'menthe_clair' }, [
      C({ titre: 'Un cours en tête-à-tête', texte: "Chaque séance dure 45 minutes, en direct sur Zoom, seule avec ton enfant. Il a toute mon attention et ose poser ses questions." }),
      C({ titre: 'Un travail lié à sa classe', texte: "Je pars de ce que ton enfant travaille à l'école, quel que soit son système scolaire, pour l'aider là où il en a besoin." }),
      C({ titre: 'Un suivi avec toi', texte: "Après chaque séance, je te fais un court bilan et je te conseille des exercices pour la semaine." }),
    ]),
    S('apropos-enfants', 'cartes', { titre: "Les enfants que **j'accompagne**", sous_titre: '', bandeau: true, fond: 'aucun' }, [
      C({ titre: 'Tous les systèmes scolaires', couleur: 'corail', points: 'Écoles françaises\nÉcoles britanniques\nÉcoles bilingues et trilingues' }),
      C({ titre: "Chaque enfant tel qu'il est", couleur: 'soleil', points: 'Enfants à haut potentiel (HPI, HPE)\nEnfants avec un TDAH\nEnfants avec des troubles dys' }),
      C({ titre: 'Quatre matières', couleur: 'vert', points: 'Français\nAnglais\nArabe\nMathématiques' }),
    ]),
    S('apropos-contact', 'appel', { titre: 'Faisons **connaissance**', texte: "Parle-moi de ton enfant lors d'un appel gratuit de 15 minutes. Tu peux aussi suivre mon quotidien de maîtresse sur Instagram.", fond: 'peche' },
      [B('Réserver un appel gratuit', APPEL), B('Voir mes services', '/services', 'contour'), B('Instagram ↗', 'https://www.instagram.com/maitressesassou', 'contour')]),
  ],
  sassouschool: [
    S('ecole-entete', 'bandeau', { surtitre: 'LES PROGRAMMES EN LIGNE DE MAÎTRESSE SASSOU', titre: 'SassouSchool',
      texte: "Où qu'il vive dans le monde, ton enfant suit le programme de sa classe, du CP au CM2. Il lit une leçon claire, fait un petit quiz et avance à son rythme.",
      points: '**5** classes, du CP au CM2\n**{lecons}** leçons avec quiz\n**Un compte parent** pour tous tes enfants', alignement: 'gauche', fond: 'vert' },
      [B('Entrer dans SassouSchool', '/ecole'), B('Créer un compte parent', '/inscription', 'contour')]),
    S('ecole-quoi', 'cartes', { titre: "Qu'est-ce que **SassouSchool** ?", sous_titre: "SassouSchool rassemble les programmes de Maîtresse Sassou en ligne : les notions de l'année en français, en mathématiques et en anglais, avec des leçons simples et des exercices corrigés automatiquement.", bandeau: false, fond: 'aucun' }, [
      C({ emoji: '📚', titre: 'Les programmes officiels', texte: "Les notions suivent l'année scolaire française, classe par classe." }),
      C({ emoji: '🌍', titre: 'Pensé pour les expatriés', texte: "Adapté aux enfants scolarisés dans une école française, britannique, bilingue ou internationale." }),
      C({ emoji: '🧒', titre: 'Au rythme de ton enfant', texte: "Pas de minuteur, pas de pression : il revient sur une leçon autant de fois qu'il en a besoin." }),
      C({ emoji: '📱', titre: 'Partout', texte: 'Sur ordinateur, tablette ou téléphone, à la maison comme en voyage.' }),
    ]),
    S('ecole-etapes', 'cartes', { titre: 'Comment **ça marche** ?', sous_titre: '', bandeau: false, fond: 'peche' }, [
      C({ emoji: '1', titre: 'Choisis la classe', texte: 'Tu choisis le programme de la classe de ton enfant, du CP au CM2.' }),
      C({ emoji: '2', titre: 'Ton enfant lit la leçon', texte: 'Une explication courte, des exemples et un encadré « À retenir » pour chaque notion.' }),
      C({ emoji: '3', titre: 'Il fait le quiz', texte: "Quelques questions vérifient qu'il a bien compris. Il peut réessayer autant qu'il veut." }),
      C({ emoji: '4', titre: "Il passe à l'étape suivante", texte: 'Il avance à son rythme et peut relire chaque leçon quand il le souhaite.' }),
    ]),
    S('ecole-classes', 'texte', { titre: 'Les **classes**', texte: '', bouton1_texte: '', bouton1_lien: '', alignement: 'gauche', fond: 'aucun' }),
    CONTENU('ecole-contenu'),
    S('ecole-cours', 'appel', { titre: 'Un accompagnement **en plus** ?', texte: 'Tu veux un accompagnement en plus du programme ? Maîtresse Sassou donne aussi des cours particuliers en direct.', fond: 'menthe_clair' },
      [B('Réserver un appel gratuit', APPEL), B('Entrer dans SassouSchool →', '/ecole', 'contour')]),
  ],
  boutique: [
    S('boutique-entete', 'bandeau', { surtitre: '', titre: 'La **boutique**', texte: 'Des livrets illustrés à imprimer pour accompagner ton enfant à la maison.', points: '', alignement: 'gauche', fond: 'aucun' }),
    CONTENU('boutique-contenu'),
  ],
  programmes: [
    S('programmes-entete', 'bandeau', { surtitre: '', titre: 'Les **programmes**, du CP au CM2', texte: "Chaque programme suit l'année scolaire française de ton enfant. Il avance seul, étape par étape : une leçon à lire, puis un petit quiz pour valider l'étape et débloquer la suivante.", points: '', alignement: 'gauche', fond: 'aucun' }),
    CONTENU('programmes-contenu'),
    S('programmes-aide', 'appel', { titre: 'Tu ne sais pas **quel niveau** choisir ?', texte: "Écris-moi : je t'aide à trouver le programme qui correspond à ton enfant.", fond: 'peche' }, [B('Me contacter', '/contact')]),
  ],
  avis: [
    S('avis-entete', 'bandeau', { surtitre: '', titre: 'Ce que disent **les parents**', texte: '', points: '', alignement: 'gauche', fond: 'aucun' }),
    CONTENU('avis-contenu'),
  ],
  contact: [
    S('contact-entete', 'bandeau', { surtitre: '', titre: 'Écris-**moi**', texte: 'Dis-moi dans quel pays tu vis et quel est le plus grand défi scolaire de ton enfant. Je te réponds personnellement.', points: '', alignement: 'gauche', fond: 'aucun' }),
    CONTENU('contact-contenu'),
  ],
  'appel-decouverte': [
    S('appel-entete', 'bandeau', { surtitre: 'Gratuit · 15 minutes · sans engagement', titre: 'Réserve ton **appel découverte**', texte: "On fait connaissance sur Zoom : tu me parles de ton enfant, de son école et de ses besoins, et je te propose la meilleure façon de l'accompagner.", points: '', alignement: 'gauche', fond: 'aucun' }),
    CONTENU('appel-contenu'),
  ],
};
// Une page enregistrée garde toujours son contenu automatique (catalogue, formulaire…)
export function completerPageCle(cle, v) {
  const defaut = PAGES_DEFAUT[cle] ?? [];
  const liste = Array.isArray(v) ? v.filter((s) => s && TYPES[s.type]) : defaut;
  const fixe = defaut.find((s) => s.type === 'contenu_page');
  if (fixe && !liste.some((s) => s.type === 'contenu_page')) liste.push(fixe);
  return liste;
}

export const THEME_DEFAUT = {
  couleurs: { fond: '#FFF8EE', vert: '#2F7D6D', titre: '#2B3A55', texte: '#4A5368', corail: '#F0806A', jaune: '#FFD98A', soleil: '#F6C453', menthe: '#9ED9C0', menthe_clair: '#DDF2EA', peche: '#FDEBD3' },
  logo: '/logo-maitresse-sassou.png',
  annonce: { visible: false, texte: 'Nouveau : les livrets de CE2 sont disponibles !', lien: '/boutique', fond: '#2F7D6D', couleur: '#FFFFFF' },
  menu: [
    { id: 'm1', texte: 'Boutique', lien: '/boutique', enfants: [] },
    { id: 'm2', texte: 'Services', lien: '/services', enfants: [
      { texte: "Apprentissage de l'écriture", lien: '/services#ecriture' }, { texte: 'Apprentissage de la lecture', lien: '/services#lecture' },
      { texte: 'Soutien scolaire', lien: '/services#soutien' }, { texte: 'Apprendre à lire en anglais', lien: '/services#anglais' }, { texte: 'Tous les services', lien: '/services' }] },
    { id: 'm3', texte: 'Avis', lien: '/avis', enfants: [] },
    { id: 'm4', texte: 'À propos', lien: '/a-propos', enfants: [] },
  ],
  bouton_appel: { visible: true, texte: 'Appel gratuit', lien: '/appel-decouverte' },
  bouton_ecole: { visible: true, texte: 'SassouSchool', lien: '/sassouschool' },
  pied: {
    liens1: [{ texte: '@maitressesassou sur Instagram', lien: 'https://www.instagram.com/maitressesassou' }, { texte: 'contact@maitresse-sassou.com', lien: 'mailto:contact@maitresse-sassou.com' }, { texte: 'WhatsApp', lien: 'https://wa.me/33745339961' }],
    liens2: [{ texte: "Installer l'application", lien: '/installer' }, { texte: 'Mentions légales', lien: '/mentions-legales' }, { texte: 'CGV', lien: '/cgv' }, { texte: 'Confidentialité', lien: '/confidentialite' }],
    texte: '',
  },
};

// Complète une valeur enregistrée avec les réglages par défaut (nouveaux champs ajoutés plus tard)
export function completerTheme(v) {
  const t = v && typeof v === 'object' ? v : {};
  return {
    ...THEME_DEFAUT, ...t,
    couleurs: { ...THEME_DEFAUT.couleurs, ...(t.couleurs || {}) },
    annonce: { ...THEME_DEFAUT.annonce, ...(t.annonce || {}) },
    bouton_appel: { ...THEME_DEFAUT.bouton_appel, ...(t.bouton_appel || {}) },
    bouton_ecole: { ...THEME_DEFAUT.bouton_ecole, ...(t.bouton_ecole || {}) },
    pied: { ...THEME_DEFAUT.pied, ...(t.pied || {}) },
    menu: Array.isArray(t.menu) ? t.menu : THEME_DEFAUT.menu,
  };
}
export function completerPage(v) {
  return completerPageCle('accueil', v);
}

export const VARIABLES_CSS = { fond: '--fond', vert: '--vert', titre: '--titre', texte: '--texte', corail: '--corail', jaune: '--jaune', soleil: '--soleil', menthe: '--menthe', menthe_clair: '--menthe-clair', peche: '--peche' };
export const NOMS_COULEURS_THEME = { fond: 'Fond du site', vert: 'Couleur principale (boutons, liens)', titre: 'Titres', texte: 'Texte', corail: 'Corail', jaune: 'Jaune clair', soleil: 'Jaune soleil', menthe: 'Menthe', menthe_clair: 'Menthe claire', peche: 'Pêche' };
export function cssTheme(theme) {
  const c = completerTheme(theme).couleurs;
  return ':root{' + Object.entries(VARIABLES_CSS).map(([k, v]) => /^#[0-9a-fA-F]{3,8}$/.test(c[k] || '') ? `${v}:${c[k]};` : '').join('') + '}';
}

// Refonte SassouSchool : nouvelles valeurs par défaut
Object.assign(PAGES_DEFAUT, { accueil: ACCUEIL_REFONTE, services: COURS_REFONTE, 'a-propos': APROPOS_REFONTE, boutique: BOUTIQUE_REFONTE });
Object.assign(THEME_DEFAUT, THEME_REFONTE);
