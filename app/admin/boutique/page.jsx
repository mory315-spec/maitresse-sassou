import { redirect } from 'next/navigation';
import { utilisateurConnecte } from '@/lib/supabase/server';
import { supabaseAdmin } from '@/lib/supabase/admin';
import AdminMenu from '@/components/AdminMenu';
import { creerProduit, majProduit } from './actions';

export const metadata = { title: 'Back-office · Boutique' };

function ChampsProduit({ p, programmes }) {
  const id = p?.id ?? 'nouveau';
  return (
    <>
      <label htmlFor={`ty-${id}`}>Type</label>
      <select id={`ty-${id}`} name="type" defaultValue={p?.type ?? 'livret'}>
        <option value="livret">Livret (PDF)</option>
        <option value="programme">Programme vidéo</option>
        <option value="seance">Séance</option>
        <option value="forfait">Forfait de séances</option>
      </select>
      <label htmlFor={`ti-${id}`}>Titre</label>
      <input id={`ti-${id}`} name="titre" defaultValue={p?.titre ?? ''} required />
      <label htmlFor={`de-${id}`}>Description</label>
      <textarea id={`de-${id}`} name="description" rows={2} defaultValue={p?.description ?? ''} />
      <label htmlFor={`ni-${id}`}>Niveau</label>
      <input id={`ni-${id}`} name="niveau" defaultValue={p?.niveau ?? ''} placeholder="CP-CE1" />
      <label htmlFor={`pr-${id}`}>Prix (€)</label>
      <input id={`pr-${id}`} name="prix" inputMode="decimal" defaultValue={p ? (p.prix_centimes / 100).toFixed(2).replace('.', ',') : ''} required />
      <label htmlFor={`pg-${id}`}>Programme lié (pour un programme vidéo)</label>
      <select id={`pg-${id}`} name="programme_id" defaultValue={p?.programme_id ?? ''}>
        <option value="">Aucun</option>
        {programmes.map((x) => <option key={x.id} value={x.id}>{x.titre}</option>)}
      </select>
      <label className="case"><input type="checkbox" name="actif" defaultChecked={p?.actif ?? true} /> Visible dans la boutique</label>
    </>
  );
}

export default async function AdminBoutique() {
  const moi = await utilisateurConnecte();
  if (!moi) redirect('/connexion?suite=/admin/boutique');
  if (moi.profil?.role !== 'admin') redirect('/espace');
  const base = supabaseAdmin();
  const [{ data: produits }, { data: programmes }] = await Promise.all([
    base.from('produits').select('*').order('cree_le'),
    base.from('programmes').select('id, titre').order('cree_le'),
  ]);

  return (
    <main className="conteneur espace" style={{ paddingTop: 0 }}>
      <AdminMenu actif="/admin/boutique" />
      <p className="encart">Le paiement en ligne n'est pas encore branché : dans la boutique, le bouton « Je le veux » envoie le parent vers la page Contact.</p>
      <div className="grille">
        <form action={creerProduit} className="carte formulaire">
          <h2 style={{ fontSize: 18 }}>Nouveau produit</h2>
          <ChampsProduit programmes={programmes ?? []} />
          <button className="bouton">Ajouter</button>
        </form>
        {produits?.map((p) => (
          <form key={p.id} action={majProduit} className="carte formulaire">
            <input type="hidden" name="id" value={p.id} />
            <ChampsProduit p={p} programmes={programmes ?? []} />
            <button className="bouton bouton-contour">Enregistrer</button>
          </form>
        ))}
      </div>
    </main>
  );
}
