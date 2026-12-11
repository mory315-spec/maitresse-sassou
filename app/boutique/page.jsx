import Link from 'next/link';
import { supabaseServeur } from '@/lib/supabase/server';

export const metadata = { title: 'Boutique' };

const TYPES = { livret: 'Livret', programme: 'Programme vidéo', seance: 'Séance', forfait: 'Forfait' };
const prix = (c, d) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: (d || 'eur').toUpperCase() }).format(c / 100);

export default async function Boutique({ searchParams }) {
  const { type } = await searchParams;
  const supabase = await supabaseServeur();
  let req = supabase.from('produits').select('id, type, titre, description, niveau, prix_centimes, devise').eq('actif', true).order('cree_le');
  if (TYPES[type]) req = req.eq('type', type);
  const { data: produits } = await req;

  return (
    <main className="conteneur espace">
      <h1 style={{ fontSize: 44 }}>La <strong>boutique</strong></h1>
      <p style={{ fontSize: 18, maxWidth: 640 }}>Des livrets d'apprentissage à télécharger et imprimer, et des programmes en vidéo pour accompagner ton enfant à la maison.</p>
      <nav aria-label="Filtrer" className="planning-actions">
        <Link href="/boutique" className={`bouton ${TYPES[type] ? 'bouton-contour' : ''}`}>Tout</Link>
        {['livret', 'programme'].map((t) => (
          <Link key={t} href={`/boutique?type=${t}`} className={`bouton ${type === t ? '' : 'bouton-contour'}`}>{TYPES[t]}s</Link>
        ))}
      </nav>
      {!produits?.length && <p className="encart">Les premiers livrets arrivent bientôt.</p>}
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
