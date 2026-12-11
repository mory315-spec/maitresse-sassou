import { redirect } from 'next/navigation';
import { utilisateurConnecte } from '@/lib/supabase/server';
import { supabaseAdmin } from '@/lib/supabase/admin';
import AdminMenu from '@/components/AdminMenu';
import BoutonConfirme from '@/components/BoutonConfirme';
import { importerAvis, majAvis, supprimerAvis } from './actions';

export const metadata = { title: 'Back-office · Avis' };

export default async function AdminAvis() {
  const moi = await utilisateurConnecte();
  if (!moi) redirect('/connexion?suite=/admin/avis');
  if (moi.profil?.role !== 'admin') redirect('/espace');
  const { data: avis } = await supabaseAdmin().from('temoignages').select('*').order('ordre');

  return (
    <main className="conteneur espace" style={{ paddingTop: 0 }}>
      <AdminMenu actif="/admin/avis" />
      <form action={importerAvis} className="carte formulaire">
        <h2 style={{ fontSize: 18 }}>Ajouter des avis</h2>
        <label htmlFor="avis">Colle un ou plusieurs avis. Pour chaque avis : le prénom sur la première ligne, le texte en dessous, puis une ligne vide avant l'avis suivant.</label>
        <textarea id="avis" name="avis" rows={10} required placeholder={'Katia\nTexte de son avis…\n\nMaman de Léo\nTexte de son avis…'} />
        <button className="bouton">Ajouter</button>
      </form>
      <p className="petit">{avis?.length ?? 0} avis. Les 3 premiers (ordre le plus petit) s'affichent sur la page d'accueil, tous s'affichent sur la page Avis.</p>
      <div className="grille">
        {avis?.map((a) => (
          <div key={a.id} className="carte">
            <form action={majAvis} className="formulaire">
              <input type="hidden" name="id" value={a.id} />
              <label htmlFor={`au-${a.id}`}>Prénom</label>
              <input id={`au-${a.id}`} name="auteur" defaultValue={a.auteur} required />
              <label htmlFor={`tx-${a.id}`}>Avis</label>
              <textarea id={`tx-${a.id}`} name="texte" rows={5} defaultValue={a.texte} required />
              <label htmlFor={`or-${a.id}`}>Ordre</label>
              <input id={`or-${a.id}`} name="ordre" type="number" defaultValue={a.ordre} />
              <label className="case"><input type="checkbox" name="visible" defaultChecked={a.visible} /> Visible sur le site</label>
              <button className="bouton bouton-contour">Enregistrer</button>
            </form>
            <form action={supprimerAvis}>
              <input type="hidden" name="id" value={a.id} />
              <BoutonConfirme className="lien" style={{ color: 'var(--brique)' }} message="Supprimer cet avis ?">Supprimer</BoutonConfirme>
            </form>
          </div>
        ))}
      </div>
    </main>
  );
}
