import Link from 'next/link';
import { supabaseServeur } from '@/lib/supabase/server';
import { NIVEAUX } from '@/lib/niveaux';

function Livres({ couleur }) {
  return (
    <svg viewBox="0 0 120 70" width="120" height="70" aria-hidden="true" className="niveau-livres">
      <path d="M14 58c-6-10-2-22 8-26-2 8 0 14-8 26z" fill="var(--vert)" opacity=".55" />
      <rect x="20" y="46" width="62" height="14" rx="3" fill={couleur} />
      <rect x="22" y="49" width="56" height="3" rx="1.5" fill="#fff" opacity=".55" />
      <rect x="26" y="31" width="58" height="14" rx="3" fill={couleur} opacity=".7" />
      <rect x="28" y="34" width="52" height="3" rx="1.5" fill="#fff" opacity=".55" />
      <rect x="92" y="38" width="16" height="22" rx="3" fill="var(--soleil)" />
      <rect x="95" y="20" width="3" height="20" rx="1.5" fill="var(--corail)" />
      <rect x="100" y="16" width="3" height="24" rx="1.5" fill="var(--vert)" />
      <rect x="104" y="22" width="3" height="18" rx="1.5" fill="var(--titre)" />
    </svg>
  );
}

export const metadata = { title: 'Boutique' };

const TYPES = { livret: 'Livret', programme: 'Programme vidéo', seance: 'Séance', forfait: 'Forfait' };
const prix = (c, d) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: (d || 'eur').toUpperCase() }).format(c / 100);
const NIVEAUX_LIVRETS = ['CP', 'CE1', 'CE2', 'CM1', 'CM2'];
const AGES = { CP: '6-7 ans', CE1: '7-8 ans', CE2: '8-9 ans', CM1: '9-10 ans', CM2: '10-11 ans' };
const titreCourt = (t) => t.includes('·') ? t.split('·').pop().trim() : 'Livret';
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
    "titre": "Mon livret de Mathématiques CE1",
    "matiere": "Mathématiques",
    "niveau": "CE1",
    "description": "Au programme : Les nombres jusqu'à 1 000, L'addition posée, La soustraction posée.",
    "pages": 8,
    "prixCentimes": 990,
    "slug": "ce1-maths"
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
    "titre": "Mon livret de Français CE2",
    "matiere": "Français",
    "niveau": "CE2",
    "description": "Au programme : Le sujet du verbe, L'accord sujet-verbe, L'adjectif.",
    "pages": 8,
    "prixCentimes": 990,
    "slug": "ce2-francais"
  },
  {
    "titre": "Mon livret de Mathématiques CE2",
    "matiere": "Mathématiques",
    "niveau": "CE2",
    "description": "Au programme : Les nombres jusqu'à 10 000, Les tables de multiplication, La multiplication posée.",
    "pages": 8,
    "prixCentimes": 990,
    "slug": "ce2-maths"
  },
  {
    "titre": "Mon livret d'Anglais CE2",
    "matiere": "Anglais",
    "niveau": "CE2",
    "description": "Au programme : Les parties du corps, Ce que j'aime, L'heure en anglais.",
    "pages": 5,
    "prixCentimes": 990,
    "slug": "ce2-anglais"
  },
  {
    "titre": "Mon livret de Français CM1",
    "matiere": "Français",
    "niveau": "CM1",
    "description": "Au programme : Les compléments circonstanciels, L'imparfait, Le futur simple.",
    "pages": 8,
    "prixCentimes": 990,
    "slug": "cm1-francais"
  },
  {
    "titre": "Mon livret de Mathématiques CM1",
    "matiere": "Mathématiques",
    "niveau": "CM1",
    "description": "Au programme : Les grands nombres, Les fractions, Les nombres décimaux.",
    "pages": 8,
    "prixCentimes": 990,
    "slug": "cm1-maths"
  },
  {
    "titre": "Mon livret d'Anglais CM1",
    "matiere": "Anglais",
    "niveau": "CM1",
    "description": "Au programme : Ma journée, Les vêtements, Décrire quelqu'un.",
    "pages": 5,
    "prixCentimes": 990,
    "slug": "cm1-anglais"
  },
  {
    "titre": "Mon livret de Français CM2",
    "matiere": "Français",
    "niveau": "CM2",
    "description": "Au programme : Les classes de mots, Le COD et le COI, Le passé simple.",
    "pages": 8,
    "prixCentimes": 990,
    "slug": "cm2-francais"
  },
  {
    "titre": "Mon livret de Mathématiques CM2",
    "matiere": "Mathématiques",
    "niveau": "CM2",
    "description": "Au programme : Comparer et ranger les décimaux, Opérations sur les décimaux, La proportionnalité.",
    "pages": 8,
    "prixCentimes": 990,
    "slug": "cm2-maths"
  },
  {
    "titre": "Mon livret d'Anglais CM2",
    "matiere": "Anglais",
    "niveau": "CM2",
    "description": "Au programme : Les pays et les nationalités, Le présent continu, Le passé simple (prétérit) : was / were.",
    "pages": 5,
    "prixCentimes": 990,
    "slug": "cm2-anglais"
  }
];

export default async function Boutique({ searchParams }) {
  const { type, niveau: niveauDemande } = await searchParams;
  const niveauChoisi = NIVEAUX_LIVRETS.includes(niveauDemande) ? niveauDemande : null;
  const tous = [...LIVRETS_CP, ...AUTRES_LIVRETS];
  const supabase = await supabaseServeur();
  let req = supabase.from('produits').select('id, type, titre, description, niveau, prix_centimes, devise').eq('actif', true).order('cree_le');
  if (TYPES[type]) req = req.eq('type', type);
  const { data: produits } = await req;

  return (
    <main className="conteneur espace">
      <h1 style={{ fontSize: 44 }}>La <strong>boutique</strong></h1>
      <p style={{ fontSize: 18, maxWidth: 640 }}>Des livrets illustrés à imprimer pour accompagner ton enfant à la maison.</p>
      <nav aria-label="Filtrer" className="planning-actions">
        <Link href="/boutique" className={`bouton ${TYPES[type] ? 'bouton-contour' : ''}`}>Tout</Link>
        {['livret', 'programme'].map((t) => (
          <Link key={t} href={`/boutique?type=${t}`} className={`bouton ${type === t ? '' : 'bouton-contour'}`}>{TYPES[t]}s</Link>
        ))}
      </nav>
      {type !== 'programme' && (
        <section aria-labelledby="livrets-cp-titre" className="section-livrets-cp">
          <header className="livrets-entete">
            <div>
              <p className="surtitre">COLLECTION DU CP AU CM2</p>
              <h2 id="livrets-cp-titre" style={{ fontSize: 'clamp(28px, 4vw, 40px)' }}>Les livrets <strong>du CP au CM2</strong></h2>
              <p style={{ fontSize: 18 }}>Choisis la classe de ton enfant. Chaque livret contient des leçons, des exercices et les corrigés.</p>
            </div>
            <img src="/livrets/illustration-mascottes.jpg" alt="" className="livrets-mascottes" width="683" height="561" />
          </header>
          {!niveauChoisi && (
            <div className="niveaux-cartes">
              {NIVEAUX.map((n) => {
                const liste = tous.filter((l) => (l.niveau || 'CP') === n.code);
                const detail = ['Français', 'Mathématiques', 'Anglais'].map((m) => [m, liste.filter((l) => l.matiere === m).length]).filter(([, c]) => c);
                return (
                  <Link key={n.code} href={`/boutique?niveau=${n.code}#livrets-${n.code}`} className="niveau-carte">
                    <span className="niveau-pastille" style={{ background: n.fond, color: n.texte }}>{n.code}</span>
                    <span className="niveau-age">{n.age}</span>
                    <Livres couleur={n.fond} />
                    <span className="niveau-compte">
                      <strong>{liste.length} livret{liste.length > 1 ? 's' : ''}</strong>
                      <span>{detail.map(([m, c]) => `${m} (${c})`).join(' + ')}</span>
                    </span>
                    <span className="bouton niveau-bouton">Découvrir →</span>
                  </Link>
                );
              })}
            </div>
          )}
          {niveauChoisi && (
            <nav className="livrets-niveaux" aria-label="Choisir une classe">
              <Link href="/boutique" className="bouton bouton-contour">← Toutes les classes</Link>
              {NIVEAUX_LIVRETS.map((n) => <Link key={n} href={`/boutique?niveau=${n}#livrets-${n}`} className={`bouton ${n === niveauChoisi ? '' : 'bouton-contour'}`}>{n}</Link>)}
            </nav>
          )}
          {NIVEAUX_LIVRETS.filter((n) => n === niveauChoisi).map((niveau) => (
            <div key={niveau} id={`livrets-${niveau}`} className="livrets-groupe">
              <h3 className="livrets-groupe-titre">{niveau} <span>· {AGES[niveau]}</span></h3>
              {(() => {
                const ordre = ['Français', 'Mathématiques', 'Anglais'];
                const liste = [...LIVRETS_CP, ...AUTRES_LIVRETS].filter((l) => (l.niveau || 'CP') === niveau).sort((x, y) => ordre.indexOf(x.matiere) - ordre.indexOf(y.matiere));
                return (
                  <div className="livrets-matiere">
                    <div className="livrets-grille">
                      {liste.map((livret) => (
                      <article key={livret.slug} className="livret-carte">
                        <a href={`/livrets/apercu-livret-${livret.niveau ? "" : "cp-"}${livret.slug}.pdf`} target="_blank" rel="noopener noreferrer" aria-label={`Aperçu : ${livret.titre}`}>
                          <img src={`/livrets/couverture-${livret.niveau ? "" : "cp-"}${livret.slug}.jpg`} alt="" className="livret-couverture" width="683" height="966" loading="lazy" />
                        </a>
                        <h4>{livret.titre.includes('·') ? `${livret.matiere} · ${titreCourt(livret.titre)}` : livret.matiere}</h4>
                        <div className="livret-bas">
                          <strong className="livret-prix">{prix(livret.prixCentimes)}</strong>
                          <a href={`/livrets/apercu-livret-${livret.niveau ? "" : "cp-"}${livret.slug}.pdf`} target="_blank" rel="noopener noreferrer" className="petit">Aperçu gratuit</a>
                        </div>
                        <Link href={`/contact?sujet=${encodeURIComponent(`Commande – ${livret.titre}`)}`} className="bouton livret-commander">Commander</Link>
                      </article>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </div>
          ))}
          <ul className="livrets-atouts">
            <li><span aria-hidden="true">📖</span> Des leçons claires et illustrées</li>
            <li><span aria-hidden="true">✅</span> Des exercices progressifs avec corrigés</li>
            <li><span aria-hidden="true">🖨️</span> Des PDF prêts à imprimer ou à utiliser sur tablette</li>
          </ul>
          <p className="petit">Le PDF complet est envoyé après confirmation du paiement.</p>
        </section>
      )}
      {!produits?.length && type === 'programme' && <p className="encart">Les programmes arrivent bientôt.</p>}
      <div className="grille">
        {produits?.map((p) => (
          <article key={p.id} className="carte">
            <p className="surtitre" style={{ fontSize: 12 }}>{TYPES[p.type].toUpperCase()}{p.niveau ? ` · ${p.niveau}` : ''}</p>
            <h2 style={{ fontSize: 20 }}>{p.titre}</h2>
            {p.description && <p className="petit">{p.description}</p>}
            <div className="ligne-admin" style={{ marginTop: 'auto' }}>
              <strong style={{ fontSize: 18, color: 'var(--titre)' }}>{prix(p.prix_centimes, p.devise)}</strong>
              {/* Le paiement (Stripe) sera branché ici */}
              <Link href={`/contact?sujet=${encodeURIComponent(p.titre)}`} className="bouton">Je le veux</Link>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
