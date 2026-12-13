// Catalogue des livrets (PDF) de Maîtresse Sassou
const LIVRETS_CP = [
  {
    titre: 'Mon livret de Français CP · Je découvre',
    matiere: 'Français',
    description: 'Je découvre (septembre à décembre) : l\'alphabet, les premiers sons de a à oi, la phrase, un ou une, un ou plusieurs. Une leçon avant chaque notion.',
    pages: 93,
    prixCentimes: 990,
    slug: 'francais-1',
  },
  {
    titre: 'Mon livret de Français CP · Je progresse',
    matiere: 'Français',
    description: 'Je progresse (janvier à mars) : c, qu et k, g et gu, au et eau, an et en, le nom, le verbe, masculin et féminin, la ponctuation, petits textes.',
    pages: 108,
    prixCentimes: 990,
    slug: 'francais-2',
  },
  {
    titre: 'Mon livret de Français CP · Je réussis',
    matiere: 'Français',
    description: 'Je réussis (avril à juin) : gn, ill, ail et eil, er et ez, les lettres muettes, les adjectifs, il et elle, être et avoir au présent, lecture fluide.',
    pages: 114,
    prixCentimes: 990,
    slug: 'francais-3',
  },
  {
    titre: 'Mon livret de Mathématiques CP · Je découvre',
    matiere: 'Mathématiques',
    description: 'Je découvre (septembre à décembre) : compter jusqu\'à 10 puis 59, additionner, soustraire, dizaines et unités, compléments à 10, longueurs, euros, solides.',
    pages: 107,
    prixCentimes: 990,
    slug: 'maths-1',
  },
  {
    titre: 'Mon livret de Mathématiques CP · Je progresse',
    matiere: 'Mathématiques',
    description: 'Je progresse (janvier à mars) : les nombres jusqu\'à 100, calculer avec les dizaines, les tables d\'addition, les masses, se repérer, mesurer avec une règle.',
    pages: 110,
    prixCentimes: 990,
    slug: 'maths-2',
  },
  {
    titre: 'Mon livret de Mathématiques CP · Je réussis',
    matiere: 'Mathématiques',
    description: 'Je réussis (avril à juin) : poser l\'addition avec retenue, la monnaie, partager, lire l\'heure, figures sur quadrillage, diagrammes, suivre un plan.',
    pages: 129,
    prixCentimes: 990,
    slug: 'maths-3',
  },
  {
    titre: "Mon livret d'Anglais CP · Je découvre",
    matiere: 'Anglais',
    description: "Je découvre (septembre à juin) : 20 thèmes pour écouter, parler et jouer : dire bonjour, les nombres, les couleurs, la famille, les animaux, le corps, les aliments, la météo, les vêtements.",
    pages: 121,
    prixCentimes: 990,
    slug: 'anglais',
  },
];

const AUTRES_LIVRETS = [
  {
    "titre": "Mon livret de Français CE1 · Lecture",
    "matiere": "Français",
    "niveau": "CE1",
    "description": "Lire les mots difficiles, lire à voix haute, qui-où-quand, l'ordre des événements, les pronoms, l'implicite, textes documentaires, consignes et récits. Livret annuel.",
    "pages": 70,
    "prixCentimes": 990,
    "slug": "ce1-francais-lecture"
  },
  {
    "titre": "Mon livret de Français CE1 · Écriture",
    "matiere": "Français",
    "niveau": "CE1",
    "description": "Les lettres attachées et les majuscules cursives, copier sans oubli, écrire et relier des phrases, décrire, raconter, écrire un message, se relire. Livret annuel.",
    "pages": 58,
    "prixCentimes": 990,
    "slug": "ce1-francais-ecriture"
  },
  {
    "titre": "Mon livret de Français CE1 · Grammaire",
    "matiere": "Français",
    "niveau": "CE1",
    "description": "La phrase et la ponctuation, les types et formes de phrases, le verbe et le sujet, les compléments, noms, déterminants et adjectifs, le groupe nominal, les accords, les pronoms. Livret annuel.",
    "pages": 106,
    "prixCentimes": 990,
    "slug": "ce1-francais-grammaire"
  },
  {
    "titre": "Mon livret de Français CE1 · Orthographe",
    "matiere": "Français",
    "niveau": "CE1",
    "description": "Les accents, le son s, c et la cédille, g, gu et ge, m devant m, b, p, les lettres muettes, les mots invariables, relire une dictée. Livret annuel.",
    "pages": 64,
    "prixCentimes": 990,
    "slug": "ce1-francais-orthographe"
  },
  {
    "titre": "Mon livret de Français CE1 · Conjugaison",
    "matiere": "Français",
    "niveau": "CE1",
    "description": "Passé, présent et futur, l'infinitif, radical et terminaison, les verbes en -er, être et avoir au présent, à l'imparfait, au futur et au passé composé. Livret annuel.",
    "pages": 76,
    "prixCentimes": 990,
    "slug": "ce1-francais-conjugaison"
  },
  {
    "titre": "Mon livret de Français CE1 · Vocabulaire",
    "matiere": "Français",
    "niveau": "CE1",
    "description": "Les mots d'un même thème, synonymes et contraires, familles de mots, préfixes et suffixes, sens propre et figuré, le dictionnaire. Livret annuel.",
    "pages": 64,
    "prixCentimes": 990,
    "slug": "ce1-francais-vocabulaire"
  },
  {
    "titre": "Mon livret de Français CE1 · Oral",
    "matiere": "Français",
    "niveau": "CE1",
    "description": "Écouter pour comprendre, raconter dans l'ordre, décrire et comparer, expliquer, donner son avis, présenter un sujet et réciter. Livret annuel.",
    "pages": 46,
    "prixCentimes": 990,
    "slug": "ce1-francais-oral"
  },
  {
    "titre": "Mon livret de Mathématiques CE1 · Je découvre",
    "matiere": "Mathématiques",
    "niveau": "CE1",
    "description": "Je découvre (septembre à décembre) : les nombres jusqu'à 1 000, l'addition posée, les longueurs, la multiplication, les fractions, les euros, les tables de 2, 5 et 10.",
    "pages": 142,
    "prixCentimes": 990,
    "slug": "ce1-maths-1"
  },
  {
    "titre": "Mon livret de Mathématiques CE1 · Je progresse",
    "matiere": "Mathématiques",
    "niveau": "CE1",
    "description": "Je progresse (janvier à mars) : la soustraction posée, les tables de 3 et 4, les masses, les prix, les angles, les figures, le partage, l'heure.",
    "pages": 106,
    "prixCentimes": 990,
    "slug": "ce1-maths-2"
  },
  {
    "titre": "Mon livret de Mathématiques CE1 · Je réussis",
    "matiere": "Mathématiques",
    "niveau": "CE1",
    "description": "Je réussis (avril à juin) : les tables de 6 à 9, multiplier par 10 et 100, les fractions, les problèmes à deux étapes, le compas, les durées, les diagrammes.",
    "pages": 106,
    "prixCentimes": 990,
    "slug": "ce1-maths-3"
  },
  {
    "titre": "Mon livret d'Anglais CE1 · J'écoute et je parle",
    "matiere": "Anglais",
    "niveau": "CE1",
    "description": "20 thèmes pour écouter, parler et jouer : se présenter, les nombres, les couleurs, la famille, les animaux, le corps, les aliments, la météo, la maison, les fêtes. Livret annuel.",
    "pages": 124,
    "prixCentimes": 990,
    "slug": "ce1-anglais"
  },
  {
    "titre": "Mon livret de Français CE2 · Lecture",
    "matiere": "Français",
    "niveau": "CE2",
    "description": "Lire avec fluidité, comprendre un récit, retrouver de qui on parle, les indices cachés, les documentaires, les recettes, la poésie et le théâtre, résumer. Livret annuel.",
    "pages": 64,
    "prixCentimes": 990,
    "slug": "ce2-francais-lecture"
  },
  {
    "titre": "Mon livret de Français CE2 · Écriture",
    "matiere": "Français",
    "niveau": "CE2",
    "description": "La cursive, la copie et la dictée, construire un paragraphe, raconter, décrire, écrire un dialogue, expliquer, relire et améliorer. Livret annuel.",
    "pages": 58,
    "prixCentimes": 990,
    "slug": "ce2-francais-ecriture"
  },
  {
    "titre": "Mon livret de Français CE2 · Grammaire",
    "matiere": "Français",
    "niveau": "CE2",
    "description": "La phrase, la ponctuation, les types et formes de phrases, le verbe, le sujet, les compléments, la nature des mots, l'adverbe, les accords, les paroles rapportées. Livret annuel.",
    "pages": 118,
    "prixCentimes": 990,
    "slug": "ce2-francais-grammaire"
  },
  {
    "titre": "Mon livret de Français CE2 · Orthographe",
    "matiere": "Français",
    "niveau": "CE2",
    "description": "Les sons s et z, c et ç, g, gu et ge, m devant m, b, p, les lettres muettes, le pluriel, le féminin, les accords, les mots invariables, la dictée. Livret annuel.",
    "pages": 64,
    "prixCentimes": 990,
    "slug": "ce2-francais-orthographe"
  },
  {
    "titre": "Mon livret de Français CE2 · Conjugaison",
    "matiere": "Français",
    "niveau": "CE2",
    "description": "Le présent, l'imparfait, le futur et le passé composé des verbes chanter, être, avoir, aller, faire, dire, venir, pouvoir, voir, vouloir et prendre. Livret annuel.",
    "pages": 100,
    "prixCentimes": 990,
    "slug": "ce2-francais-conjugaison"
  },
  {
    "titre": "Mon livret de Français CE2 · Vocabulaire",
    "matiere": "Français",
    "niveau": "CE2",
    "description": "Le dictionnaire, les familles de mots, préfixes et suffixes, synonymes et antonymes, mots généraux et précis, les sens d'un mot, enrichir son vocabulaire. Livret annuel.",
    "pages": 64,
    "prixCentimes": 990,
    "slug": "ce2-francais-vocabulaire"
  },
  {
    "titre": "Mon livret de Français CE2 · Oral",
    "matiere": "Français",
    "niveau": "CE2",
    "description": "Écouter pour comprendre, parler clairement, raconter, présenter un sujet, participer à une discussion, réciter et jouer un texte. Livret annuel.",
    "pages": 40,
    "prixCentimes": 990,
    "slug": "ce2-francais-oral"
  },
  {
    "titre": "Mon livret de Mathématiques CE2 · Je découvre",
    "matiere": "Mathématiques",
    "niveau": "CE2",
    "description": "Septembre à décembre : les nombres jusqu'à 10 000, la droite graduée, l'addition et la soustraction posées, les tables, les fractions, les euros, les angles.",
    "pages": 120,
    "prixCentimes": 990,
    "slug": "ce2-maths-1"
  },
  {
    "titre": "Mon livret de Mathématiques CE2 · Je progresse",
    "matiere": "Mathématiques",
    "niveau": "CE2",
    "description": "Janvier à mars : comparer et additionner des fractions, multiplier par 10 et 100, comprendre la division, les partages avec reste, les prix, les masses, les solides.",
    "pages": 108,
    "prixCentimes": 990,
    "slug": "ce2-maths-2"
  },
  {
    "titre": "Mon livret de Mathématiques CE2 · Je réussis",
    "matiere": "Mathématiques",
    "niveau": "CE2",
    "description": "Avril à juin : la multiplication posée, les problèmes en plusieurs étapes, le périmètre, les contenances, l'heure et les durées, le cercle, la symétrie, les diagrammes.",
    "pages": 114,
    "prixCentimes": 990,
    "slug": "ce2-maths-3"
  },
  {
    "titre": "Mon livret d'Anglais CE2 · J'écoute et je parle",
    "matiere": "Anglais",
    "niveau": "CE2",
    "description": "18 thèmes : se présenter, les émotions, la famille, compter jusqu'à 100, les animaux, le calendrier, la météo, la journée, la maison, la ville, les pays anglophones. Livret annuel.",
    "pages": 112,
    "prixCentimes": 990,
    "slug": "ce2-anglais"
  }
];

export const NIVEAUX_LIVRETS = ['CP', 'CE1', 'CE2', 'CM1', 'CM2'];
export const LIVRETS = [...LIVRETS_CP.map((l) => ({ ...l, niveau: 'CP', cp: true })), ...AUTRES_LIVRETS];
export const ORDRE_MATIERES = ['Français', 'Mathématiques', 'Anglais'];
export const titreCourt = (t) => (t.includes('·') ? t.split('·').pop().trim() : 'Livret annuel');
export const couverture = (l) => `/livrets/couverture-${l.cp ? 'cp-' : ''}${l.slug}.jpg`;
export const apercu = (l) => `/livrets/apercu-livret-${l.cp ? 'cp-' : ''}${l.slug}.pdf`;
export const prixLivret = (c) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(c / 100);
export const trouverLivret = (slug) => LIVRETS.find((l) => l.slug === slug) ?? null;
