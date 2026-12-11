import Link from 'next/link';
import { supabaseServeur } from '@/lib/supabase/server';

export const metadata = { title: 'Boutique' };

const TYPES = { livret: 'Livret', programme: 'Programme vidéo', seance: 'Séance', forfait: 'Forfait' };
const prix = (c, d) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: (d || 'eur').toUpperCase() }).format(c / 100);
const LIVRETS_CP = [
  {
    titre: 'Mon livret de Français CP',
    matiere: 'Français',
    description: '15 notions pour lire, écrire et comprendre, avec Renard et Chouette.',
    pages: 35,
    prixCentimes: 290,
    slug: 'francais',
  },
  {
    titre: 'Mon livret de Mathématiques CP',
    matiere: 'Mathématiques',
    description: '15 notions pour compter, observer et résoudre avec Lapin et Renard.',
    pages: 35,
    prixCentimes: 290,
    slug: 'maths',
  },
  {
    titre: "Mon livret d'Anglais CP",
    matiere: 'Anglais',
    description: '5 notions pour découvrir les premiers mots avec Chouette et Lapin.',
    pages: 13,
    prixCentimes: 190,
    slug: 'anglais',
  },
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
            <p className="surtitre">COLLECTION 6–7 ANS</p>
            <h2 id="livrets-cp-titre" style={{ fontSize: 32 }}>Les livrets <strong>CP</strong></h2>
            <p>Une notion, une illustration et trois activités par étape. Corrigés inclus.</p>
          </div>
          <div className="grille">
            {LIVRETS_CP.map((livret) => (
              <article key={livret.slug} className="carte livret-cp-carte">
                <img
                  src={`/livrets/couverture-cp-${livret.slug}.jpg`}
                  alt={`Couverture du livret de ${livret.matiere} CP avec des personnages animaux`}
                  className="livret-cp-couverture"
                  width="683"
                  height="1000"
                />
                <p className="surtitre" style={{ fontSize: 12 }}>LIVRET ILLUSTRÉ · CP · PDF</p>
                <h3>{livret.titre}</h3>
                <p className="petit">{livret.description}</p>
                <p className="petit">{livret.pages} pages · exercices et corrigés · à imprimer</p>
                <div className="livret-cp-actions">
                  <strong className="livret-cp-prix">{prix(livret.prixCentimes)}</strong>
                  <a href={`/livrets/apercu-livret-cp-${livret.slug}.pdf`} target="_blank" rel="noopener noreferrer">Voir l'aperçu gratuit</a>
                  <Link href={`/contact?sujet=${encodeURIComponent(`Commande – ${livret.titre}`)}`} className="bouton">Commander ce livret</Link>
                  <span className="petit">Envoi du PDF complet après confirmation du paiement.</span>
                </div>
              </article>
            ))}
          </div>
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
