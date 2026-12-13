// Contenu de la refonte SassouSchool (maquette « SassouSchool.pdf »)
const S = (id, type, reglages, blocs = []) => ({ id, type, visible: true, reglages, blocs: blocs.map((b, i) => ({ id: `${id}-${i}`, ...b })) });
const B = (texte, lien, style = 'plein') => ({ texte, lien, style });

export const ACCUEIL_REFONTE = [
  S('r-heros', 'heros2', {
    surtitre: 'La maîtresse des enfants du monde',
    titre: 'SassouSchool, le programme interactif en ligne du CP au CM2',
    texte: 'Où que vous viviez dans le monde, ton enfant travaille les notions du primaire à son rythme.\n\nIl découvre une leçon, s’entraîne avec des exercices interactifs et vérifie ses acquis grâce aux quiz corrigés automatiquement.',
    bouton1_texte: 'Découvrir SassouSchool →', bouton1_lien: '/sassouschool',
    bouton2_texte: 'Voir comment ça marche ↓', bouton2_lien: '#fonctionnement',
    image: '/sassouschool-enfant-tablette.jpg',
    image_alt: 'Une enfant, de dos, répond à un quiz de multiplication sur une tablette, à côté de son cahier et d’un livret de mathématiques CE2.',
    chiffres: '5 niveaux du CP au CM2\n{lecons} leçons avec quiz\nUn compte pour toute la famille',
  }),
  S('r-matieres', 'matieres', { titre: 'Qu’apprend ton enfant sur **SassouSchool** ?', sous_titre: 'Les notions sont organisées par classe, du CP au CM2.', colonnes: '3', fond: 'peche' }, [
    { titre: 'Français', glyphe: 'Aa', couleur: 'corail', badge: '', texte: 'Lire, écrire et comprendre des textes. Travailler la grammaire et l’orthographe.' },
    { titre: 'Mathématiques', glyphe: '× ÷', couleur: 'menthe', badge: '', texte: 'Calculer, résoudre des problèmes, mesurer et découvrir la géométrie.' },
    { titre: 'Sciences', glyphe: '☀', couleur: 'soleil', badge: '', texte: 'Observer le vivant, explorer la matière et comprendre son environnement.' },
    { titre: 'Anglais', glyphe: 'Hi!', couleur: 'vert', badge: '', texte: 'Se présenter, nommer les objets du quotidien et construire des phrases.' },
    { titre: 'Arabe', glyphe: 'ب', couleur: 'corail', badge: 'Bientôt disponible', texte: 'Reconnaître les lettres et apprendre à lire et à écrire ses premiers mots.' },
    { titre: 'Initiation à l’IA', glyphe: 'IA', couleur: 'menthe', badge: 'Bientôt disponible', texte: 'Comprendre comment fonctionne une IA et apprendre à vérifier ses réponses.' },
  ]),
  S('r-etapes', 'etapes', { titre: 'Comment fonctionne **SassouSchool** ?', lien_texte: 'Découvrir les programmes →', lien: '/programmes', ancre: 'fonctionnement', fond: 'aucun' }, [
    { titre: 'Ton compte parent', texte: 'Crée un profil pour chacun de tes enfants.', couleur: 'corail' },
    { titre: 'Sa classe', texte: 'Choisis son niveau et découvre les notions à travailler.', couleur: 'soleil' },
    { titre: 'Une leçon et un quiz', texte: 'Ton enfant lit les exemples et vérifie ce qu’il a compris.', couleur: 'menthe' },
    { titre: 'Sa progression', texte: 'Il peut réessayer, puis débloquer la suite du parcours.', couleur: 'corail' },
  ]),
  S('r-niveaux', 'niveaux', {
    titre: 'Choisis **le programme de ton enfant**', sous_titre: 'Retrouve les matières et le détail des leçons pour chaque classe.',
    desc_CP: 'Lire ses premiers mots et découvrir les nombres.', desc_CE1: 'Écrire des phrases et gagner en aisance en calcul.',
    desc_CE2: 'Consolider la grammaire et les quatre opérations.', desc_CM1: 'Analyser une phrase et travailler les fractions.',
    desc_CM2: 'Préparer l’entrée au collège en français et en maths.', lien_texte: 'Voir le programme →', fond: 'aucun',
  }),
  S('r-apercu', 'apercu_quiz', {
    surtitre: 'Un aperçu de la plateforme', titre: 'Découvre **SassouSchool en images**',
    texte: 'Essaie avec ton enfant une leçon de CE2 sur la table de 7, puis passe au quiz pour vérifier le résultat.',
    bouton1_texte: 'Essayer une leçon →', bouton1_lien: '/decouvrir/lecon',
    matiere: 'Mathématiques · CE2', compteur: 'Quiz 1 / 4', consigne: 'Choisis le bon résultat.', question: '7 × 8 = ?',
    choix: '54\n56\n64', bonne: '56', message: 'Bravo ! 7 × 8 = 56.', fond: 'menthe_clair',
  }),
  S('r-avantages', 'avantages', { titre: 'Pourquoi choisir **SassouSchool** ?', fond: 'menthe_clair' }, [
    { titre: 'Conçu par une enseignante', texte: 'Des explications et des exemples pensés pour les enfants du primaire.' },
    { titre: 'Une progression structurée', texte: 'Chaque notion s’inscrit dans un parcours organisé par classe.' },
    { titre: 'Des exercices interactifs', texte: 'Une correction immédiate pour vérifier ce qui est compris.' },
    { titre: 'À son rythme', texte: 'Ton enfant peut relire la leçon et refaire le quiz sans minuteur.' },
    { titre: 'Partout dans le monde', texte: 'Sur ordinateur, tablette ou téléphone, à la maison ou en voyage.' },
    { titre: 'Un espace pour la famille', texte: 'Tu retrouves chaque enfant, sa classe et sa progression au même endroit.' },
  ]),
  S('r-boutique', 'boutique_selection', {
    surtitre: 'La boutique', titre: 'Les livrets pédagogiques de **Maîtresse Sassou**',
    texte: 'Du CP au CE2, retrouve mes leçons illustrées, les exercices et leurs corrigés en PDF, à imprimer ou à consulter sur tablette.',
    bouton1_texte: 'Découvrir la boutique', bouton1_lien: '/boutique', lien_texte: 'Feuilleter un extrait gratuit →', lien: 'apercu',
    livrets: 'francais-1\nmaths-1\nanglais', fond: 'peche',
  }),
  S('r-presentation', 'presentation', {
    image: '/sassouschool-cahier.jpg', forme: 'rond', titre: 'Une **enseignante** derrière chaque apprentissage', sous_titre: 'Moi, c’est Maîtresse Sassou !',
    texte: 'Enseignante et maman de deux enfants trilingues, je vis aux Émirats arabes unis depuis près de sept ans. Formée en sciences de l’éducation et aux troubles du neurodéveloppement, j’accompagne les enfants du primaire qui grandissent entre plusieurs langues.\n\nJ’ai créé SassouSchool pour qu’ils puissent continuer à lire, à écrire et à travailler les notions du primaire en français, où qu’ils vivent.',
    citation: '', lien_texte: 'Découvrir mon parcours →', lien: '/a-propos', fond: 'aucun',
  }),
  S('r-avis', 'avis_extraits', { titre: 'Les parents font confiance à **Maîtresse Sassou**', precision: 'Extraits sur les cours particuliers', lien_texte: 'Lire les avis sur Trustpilot →', lien: 'https://fr.trustpilot.com/review/maitresse-sassou.com', fond: 'menthe_clair' }, [
    { prenom: 'Sabah', extrait: 'Elle est organisée, attentive et nous envoie un récapitulatif à chaque fin de séance.' },
    { prenom: 'Célia', extrait: 'Les cours sont adaptés à son rythme et se déroulent toujours dans la bonne humeur.' },
    { prenom: 'Sonia', extrait: 'Mon fils de 6 ans a énormément progressé en arabe et surtout, il prend beaucoup de plaisir à apprendre.' },
  ]),
  S('r-cours', 'encart', { titre: 'Besoin d’un accompagnement personnalisé ?', taille: 'petit', texte: 'Je propose aussi des cours individuels en visioconférence.', bouton1_texte: 'Découvrir les cours particuliers', bouton1_lien: '/services', bouton1_style: 'contour', fond: 'peche' }),
  S('r-faq', 'faq', { titre: 'Les questions **que tu te poses**', colonnes: '2', fond: 'menthe_clair' }, [
    { question: 'Qu’est-ce que SassouSchool ?', reponse: 'SassouSchool est la plateforme en ligne de Maîtresse Sassou : des leçons courtes, des exemples et des quiz corrigés automatiquement, organisés par classe, du CP au CM2.' },
    { question: 'À partir de quel âge peut-on commencer ?', reponse: 'Dès le CP, vers 6 ans. Les programmes vont du CP (6–7 ans) au CM2 (10–11 ans).' },
    { question: 'Les leçons suivent-elles le programme français ?', reponse: 'Les notions sont organisées par classe, comme à l’école primaire en France, en français, en mathématiques, en anglais et en sciences. SassouSchool permet de les réviser et de les consolider ; il ne remplace pas l’école.' },
    { question: 'Mon enfant est en école internationale. Est-ce adapté ?', reponse: 'Oui. SassouSchool l’aide à garder le lien avec le français et à travailler les notions du primaire, quel que soit son système scolaire.' },
    { question: 'Dois-je accompagner mon enfant pendant les leçons ?', reponse: 'Ce n’est pas obligatoire. Au début, les plus jeunes ont souvent besoin de toi pour lire les consignes ; les plus grands peuvent avancer seuls.' },
    { question: 'Comment choisir sa classe ?', reponse: 'Choisis la classe que ton enfant suit cette année, ou celle de l’année précédente pour réviser. Tu peux changer de classe à tout moment dans son profil.' },
    { question: 'Peut-il avancer à son rythme ?', reponse: 'Oui. Il n’y a pas de minuteur : il peut relire une leçon et refaire un quiz autant de fois qu’il le souhaite.' },
    { question: 'Comment suivre ses progrès ?', reponse: 'Dans ton espace parent, tu vois pour chaque enfant les leçons terminées, les résultats aux quiz, les notions à revoir et le temps passé.' },
    { question: 'Un seul compte suffit-il pour plusieurs enfants ?', reponse: 'Oui. Avec un seul compte parent, chaque enfant a son propre profil, sa classe et sa progression.' },
    { question: 'Quels appareils peut-on utiliser ?', reponse: 'Un ordinateur, une tablette ou un téléphone avec un navigateur internet. Tu peux aussi ajouter SassouSchool à l’écran d’accueil, comme une application.' },
    { question: 'Quelle différence entre les parcours et les livrets ?', reponse: 'Les parcours SassouSchool se font en ligne, avec des quiz corrigés automatiquement. Les livrets sont des PDF à imprimer ou à utiliser sur tablette, avec les leçons, les exercices et leurs corrigés.' },
    { question: 'Comment recevoir mon livret après l’achat ?', reponse: 'Clique sur « Commander » et envoie ta demande. Je te réponds avec les modalités de paiement, puis je t’envoie le PDF une fois le paiement confirmé.' },
    { question: 'Combien coûte l’accès à SassouSchool ?', reponse: 'Pour le moment, la création du compte parent et l’accès à SassouSchool sont gratuits.' },
  ]),
  S('r-final', 'appel_final', { titre: 'Prêt à accompagner ton enfant dans **ses apprentissages** ?', texte: 'Avec SassouSchool, il avance à son rythme, où que vous viviez.', fond: 'jaune' },
    [B('Découvrir SassouSchool →', '/sassouschool'), B('Explorer la boutique', '/boutique', 'contour')]),
];

export const COURS_REFONTE = [
  S('c-entete', 'entete_page', { surtitre: 'Cours particuliers en ligne', titre: 'Un accompagnement **adapté à ton enfant**', texte: '45 minutes en individuel sur Zoom, puis un court bilan pour les parents.', fond: 'aucun' }),
  S('c-cartes', 'cartes_image', { fond: 'peche' }, [
    { image: '/accompagnements/ecriture.jpg', titre: 'Écriture', texte: 'Travailler le geste et la formation des lettres en cursive ou en script.', couleur: 'corail' },
    { image: '/accompagnements/lecture.jpg', titre: 'Lecture', texte: 'Découvrir les sons et apprendre à déchiffrer avec la méthode Apili.', couleur: 'soleil' },
    { image: '/accompagnements/soutien.jpg', titre: 'Soutien scolaire', texte: 'Revoir les notions étudiées en classe et s’entraîner à les utiliser.', couleur: 'menthe' },
    { image: '/accompagnements/anglais.jpg', titre: 'Lecture en anglais', texte: 'Associer lettres et sons pour lire ses premiers mots en anglais.', couleur: 'vert' },
  ]),
  S('c-appel', 'encart', { titre: 'Un premier échange **gratuit de 15 minutes**', taille: 'grand', texte: 'École française, britannique ou bilingue, profil DYS, TDAH ou haut potentiel… Parlons de ses besoins et des adaptations possibles. Le tarif dépend du suivi et du nombre de séances.', bouton1_texte: 'Réserver un appel gratuit', bouton1_lien: '/appel-decouverte', bouton1_style: 'plein', fond: 'menthe_clair' }),
];

export const APROPOS_REFONTE = [
  S('a-presentation', 'presentation', {
    image: '/sassouschool-enfant-tablette.jpg', forme: 'arche', titre: 'Une **enseignante** derrière chaque apprentissage', sous_titre: 'Moi, c’est Maîtresse Sassou !',
    texte: 'Enseignante et maman de deux enfants trilingues, je vis aux Émirats arabes unis depuis près de sept ans. Formée en sciences de l’éducation et aux troubles du neurodéveloppement, j’accompagne les enfants du primaire qui grandissent entre plusieurs langues.\n\nJ’ai créé SassouSchool pour qu’ils puissent continuer à lire, à écrire et à travailler les notions du primaire en français, où qu’ils vivent.',
    citation: 'Ma conviction ? Chaque enfant est capable de progresser lorsqu’on lui donne les moyens d’apprendre à sa manière.', lien_texte: '', lien: '', fond: 'aucun',
  }),
  S('a-parcours', 'matieres', { titre: 'Comment je construis **les parcours**', sous_titre: '', colonnes: '3', fond: 'peche' }, [
    { titre: 'Une notion à la fois', glyphe: '', couleur: 'corail', badge: '', texte: 'Je pars d’un objectif précis, comme retrouver un résultat de la table de 7.' },
    { titre: 'Un exemple concret', glyphe: '', couleur: 'soleil', badge: '', texte: 'J’utilise des situations familières pour montrer à l’enfant comment raisonner.' },
    { titre: 'Un temps pour essayer', glyphe: '', couleur: 'menthe', badge: '', texte: 'Le quiz lui permet de vérifier sa réponse et de revenir à la leçon si nécessaire.' },
  ]),
];

export const BOUTIQUE_REFONTE = [
  S('b-entete', 'entete_page', { surtitre: 'La boutique de Maîtresse Sassou', titre: 'Mes livrets **à imprimer ou à utiliser sur tablette**', texte: '', fond: 'peche' }),
  S('b-contenu', 'contenu_page', {}),
  S('b-pdf', 'entete_page', { surtitre: '', titre: 'Comment recevoir **ton PDF** ?', texte: 'Choisis ton livret et envoie ta demande grâce au formulaire prérempli.\nJe te réponds avec les modalités de paiement et d’envoi. Une fois le paiement confirmé,\nje t’envoie ton PDF avec les leçons, les exercices et leurs corrigés.', fond: 'menthe_clair' }),
];

export const THEME_REFONTE = {
  couleurs: { fond: '#FFF9ED', vert: '#287D6C', titre: '#293852', texte: '#3E4660', corail: '#F28368', jaune: '#FFDB8C', soleil: '#F8CA59', menthe: '#9BDAC5', menthe_clair: '#DFF2EB', peche: '#FCEBD6' },
  logo: '/logo-maitresse-sassou.png',
  annonce: { visible: false, texte: '', lien: '', fond: '#287D6C', couleur: '#FFFFFF' },
  menu: [
    { id: 'm1', texte: 'SassouSchool', lien: '/sassouschool', enfants: [] },
    { id: 'm2', texte: 'Programmes', lien: '/programmes', enfants: [] },
    { id: 'm3', texte: 'Boutique', lien: '/boutique', enfants: [] },
    { id: 'm4', texte: 'Cours particuliers', lien: '/services', enfants: [] },
    { id: 'm5', texte: 'Avis', lien: '/avis', enfants: [] },
    { id: 'm6', texte: 'À propos', lien: '/a-propos', enfants: [] },
  ],
  bouton_appel: { visible: false, texte: 'Appel gratuit', lien: '/appel-decouverte', icone: 'telephone' },
  bouton_ecole: { visible: true, texte: 'Mon espace', lien: '/ecole', icone: 'aucune' },
  pied: {
    liens1: [{ texte: 'Instagram', lien: 'https://www.instagram.com/maitressesassou' }, { texte: 'WhatsApp', lien: 'https://wa.me/33745339961' }, { texte: 'contact@maitresse-sassou.com', lien: 'mailto:contact@maitresse-sassou.com' }],
    liens2: [{ texte: 'Installer l’application', lien: '/installer' }, { texte: 'Mentions légales', lien: '/mentions-legales' }, { texte: 'CGV', lien: '/cgv' }, { texte: 'Confidentialité', lien: '/confidentialite' }],
    texte: '',
  },
};
