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
  heros: {
    nom: 'Bannière principale', icone: '🖼️',
    champs: [f('surtitre', 'texte', 'Surtitre'), f('titre', 'titre', 'Titre'), f('texte', 'texte_long', 'Texte'),
      ...BOUTON(1, 'Bouton principal'), ...BOUTON(2, 'Bouton secondaire'),
      f('image', 'image', 'Image'), f('image_alt', 'texte', "Description de l'image (accessibilité)"), FOND],
  },
  cartes: {
    nom: 'Cartes à bandeau de couleur', icone: '🗂️',
    champs: [f('titre', 'titre', 'Titre'), f('sous_titre', 'texte', 'Sous-titre'), FOND],
    bloc: { nom: 'Carte', champs: [f('titre', 'texte', 'Titre'), f('texte', 'texte_long', 'Texte'), f('points', 'lignes', 'Liste à puces (une par ligne)'), f('couleur', 'couleur', 'Couleur du bandeau')] },
  },
  texte_image: {
    nom: 'Image avec texte', icone: '🧩',
    champs: [f('image', 'image', 'Image'), f('forme', 'choix', "Forme de l'image", { options: { rond: 'Ronde', arrondi: 'Coins arrondis', arche: 'Arche' } }),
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
    champs: [f('titre', 'titre', 'Titre'), FOND],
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
  return Array.isArray(v) ? v.filter((s) => s && TYPES[s.type]) : ACCUEIL_DEFAUT;
}

export const VARIABLES_CSS = { fond: '--fond', vert: '--vert', titre: '--titre', texte: '--texte', corail: '--corail', jaune: '--jaune', soleil: '--soleil', menthe: '--menthe', menthe_clair: '--menthe-clair', peche: '--peche' };
export const NOMS_COULEURS_THEME = { fond: 'Fond du site', vert: 'Couleur principale (boutons, liens)', titre: 'Titres', texte: 'Texte', corail: 'Corail', jaune: 'Jaune clair', soleil: 'Jaune soleil', menthe: 'Menthe', menthe_clair: 'Menthe claire', peche: 'Pêche' };
export function cssTheme(theme) {
  const c = completerTheme(theme).couleurs;
  return ':root{' + Object.entries(VARIABLES_CSS).map(([k, v]) => /^#[0-9a-fA-F]{3,8}$/.test(c[k] || '') ? `${v}:${c[k]};` : '').join('') + '}';
}
