import Link from 'next/link';
import { supabaseServeur } from '@/lib/supabase/server';

export const metadata = { title: 'Boutique' };

const TYPES = { livret: 'Livret', programme: 'Programme vidéo', seance: 'Séance', forfait: 'Forfait' };
const prix = (c, d) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: (d || 'eur').toUpperCase() }).format(c / 100);
const NIVEAUX_LIVRETS = ['CP', 'CE1', 'CE2', 'CM1', 'CM2'];
const AGES = { CP: '6-7 ans', CE1: '7-8 ans', CE2: '8-9 ans', CM1: '9-10 ans', CM2: '10-11 ans' };
const titreCourt = (t) => t.includes('·') ? t.split('·').pop().trim() : t.replace(/^Mon livret (de |d')/, '');
const LIVRETS_CP = [
  {
    titre: 'Mon livret de Français CP · Livret 1 sur 3',
    matiere: 'Français',
    description: 'Je découvre (septembre à décembre) : l\'alphabet, les premiers sons de a à oi, la phrase, un ou une, un ou plusieurs. Une leçon avant chaque notion.',
    pages: 93,
    prixCentimes: 990,
    slug: 'francais-1',
  },
  {
    titre: 'Mon livret de Français CP · Livret 2 sur 3',
    matiere: 'Français',
    description: 'Je progresse (janvier à mars) : c, qu et k, g et gu, au et eau, an et en, le nom, le verbe, masculin et féminin, la ponctuation, petits textes.',
    pages: 108,
    prixCentimes: 990,
    slug: 'francais-2',
  },
  {
    titre: 'Mon livret de Français CP · Livret 3 sur 3',
    matiere: 'Français',
    description: 'Je réussis (avril à juin) : gn, ill, ail et eil, er et ez, les lettres muettes, les adjectifs, il et elle, être et avoir au présent, lecture fluide.',
    pages: 114,
    prixCentimes: 990,
    slug: 'francais-3',
  },
  {
    titre: 'Mon livret de Mathématiques CP · Livret 1 sur 3',
    matiere: 'Mathématiques',
    description: 'Je découvre (septembre à décembre) : compter jusqu\'à 10 puis 59, additionner, soustraire, dizaines et unités, compléments à 10, longueurs, euros, solides.',
    pages: 107,
    prixCentimes: 990,
    slug: 'maths-1',
  },
  {
    titre: 'Mon livret de Mathématiques CP · Livret 2 sur 3',
    matiere: 'Mathématiques',
    description: 'Je progresse (janvier à mars) : les nombres jusqu\'à 100, calculer avec les dizaines, les tables d\'addition, les masses, se repérer, mesurer avec une règle.',
    pages: 110,
    prixCentimes: 990,
    slug: 'maths-2',
  },
  {
    titre: 'Mon livret de Mathématiques CP · Livret 3 sur 3',
    matiere: 'Mathématiques',
    description: 'Je réussis (avril à juin) : poser l\'addition avec retenue, la monnaie, partager, lire l\'heure, figures sur quadrillage, diagrammes, suivre un plan.',
    pages: 129,
    prixCentimes: 990,
    slug: 'maths-3',
  },
  {
    titre: "Mon livret d'Anglais CP · Livret annuel",
    matiere: 'Anglais',
    description: "Je découvre (septembre à juin) : 20 thèmes pour écouter, parler et jouer : dire bonjour, les nombres, les couleurs, la famille, les animaux, le corps, les aliments, la météo, les vêtements.",
    pages: 121,
    prixCentimes: 990,
    slug: 'anglais',
  },
];

const AUTRES_LIVRETS = [
  {
    "titre": "Mon livret de Français CE1",
    "matiere": "Français",
    "niveau": "CE1",
    "description": "Au programme : Le nom et le déterminant, Le verbe, Le singulier et le pluriel.",
    "pages": 8,
    "prixCentimes": 990,
    "slug": "ce1-francais"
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
    "titre": "Mon livret d'Anglais CE1",
    "matiere": "Anglais",
    "niveau": "CE1",
    "description": "Au programme : La famille, Les animaux, Dire comment on va.",
    "pages": 5,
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
  const { type } = await searchParams;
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
          <div>
            <p className="surtitre">COLLECTION DU CP AU CM2</p>
            <h2 id="livrets-cp-titre" style={{ fontSize: 32 }}>Les livrets <strong>du CP au CM2</strong></h2>
            <p>Choisis la classe de ton enfant. Chaque livret contient des leçons, des exercices et les corrigés.</p>
          </div>
          <nav className="livrets-niveaux" aria-label="Choisir une classe">
            {NIVEAUX_LIVRETS.map((n) => <a key={n} href={`#livrets-${n}`} className="bouton bouton-contour">{n}</a>)}
          </nav>
          {NIVEAUX_LIVRETS.map((niveau) => (
            <div key={niveau} id={`livrets-${niveau}`} className="livrets-groupe">
              <h3 className="livrets-groupe-titre">{niveau} <span>· {AGES[niveau]}</span></h3>
              {['Français', 'Mathématiques', 'Anglais'].map((matiere) => {
                const liste = [...LIVRETS_CP, ...AUTRES_LIVRETS].filter((l) => (l.niveau || 'CP') === niveau && l.matiere === matiere);
                if (!liste.length) return null;
                return (
                  <div key={matiere} className="livrets-matiere">
                    <h4 className="livrets-matiere-titre">{matiere} <span>· {liste.length} livret{liste.length > 1 ? 's' : ''}</span></h4>
                    <div className="livrets-grille">
                      {liste.map((livret) => (
                      <article key={livret.slug} className="livret-carte">
                        <a href={`/livrets/apercu-livret-${livret.niveau ? "" : "cp-"}${livret.slug}.pdf`} target="_blank" rel="noopener noreferrer" aria-label={`Aperçu : ${livret.titre}`}>
                          <img src={`/livrets/couverture-${livret.niveau ? "" : "cp-"}${livret.slug}.jpg`} alt="" className="livret-couverture" width="683" height="966" loading="lazy" />
                        </a>
                        <h4>{titreCourt(livret.titre)}</h4>
                        <p className="livret-infos">{livret.pages} pages · corrigés inclus</p>
                        <p className="livret-resume">{livret.description}</p>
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
              })}
            </div>
          ))}
          <p className="petit">Les livrets sont des PDF à imprimer. Le PDF complet est envoyé après confirmation du paiement.</p>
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
