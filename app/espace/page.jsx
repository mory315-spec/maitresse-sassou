import { supabaseServeur, utilisateurConnecte } from '@/lib/supabase/server';
import { ajouterEnfant, modifierProfil, deconnexion } from './actions';
import { supabaseAdmin } from '@/lib/supabase/admin';
import Link from 'next/link';
import ChangerMotDePasse from '@/components/ChangerMotDePasse';

export const metadata = { title: 'Mon espace' };

const FUSEAUX = [
  ['Asia/Dubai', 'Émirats (Dubaï)'], ['Asia/Riyadh', 'Arabie saoudite'], ['Asia/Qatar', 'Qatar'],
  ['Europe/Paris', 'France'], ['Europe/London', 'Royaume-Uni'], ['Africa/Casablanca', 'Maroc'],
  ['Africa/Abidjan', "Côte d'Ivoire, Sénégal"], ['America/Montreal', 'Québec'], ['America/New_York', 'États-Unis (Est)'],
  ['Asia/Singapore', 'Singapour'], ['Asia/Bangkok', 'Thaïlande'], ['Australia/Sydney', 'Australie (Sydney)'],
];

export default async function EspaceParent() {
  const moi = await utilisateurConnecte();
  if (!moi) return (
    <main className="conteneur espace">
      <div className="sassou-entree">
        <img src="/logo-maitresse-sassou.png" alt="Maîtresse Sassou" width="300" height="100" />
        <p className="surtitre">SASSOUSCHOOL</p>
        <h1>Apprendre à son <strong>rythme</strong></h1>
        <p>Découvre les programmes du CP au CM2, lis les leçons et fais les exercices directement, sans créer de compte.</p>
        <div className="planning-actions">
          <Link href="/programmes" className="bouton">Ouvrir les programmes</Link>
          <Link href="/boutique" className="bouton bouton-contour">Voir les livrets</Link>
          <Link href="/connexion?suite=/espace" className="bouton bouton-contour">Accéder à mon compte</Link>
        </div>
      </div>
    </main>
  );
  const { profil } = moi;
  const fuseau = profil?.fuseau || 'Asia/Dubai';
  const supabase = await supabaseServeur();

  const [{ data: enfants }, { data: seances }] = await Promise.all([
    supabase.from('enfants').select('id, prenom, niveau').eq('parent_id', moi.user.id).order('prenom'),
    supabase.from('creneaux').select('id, debut, duree_min, zoom_lien, enfants!inner(prenom, parent_id)')
      .eq('statut', 'reserve').eq('enfants.parent_id', moi.user.id)
      .gte('debut', new Date(Date.now() - 3600_000).toISOString()).order('debut'),
  ]);

  // Programmes suivis par chaque enfant, avec sa progression
  const idsEnfants = (enfants ?? []).map((e) => e.id);
  const admin = supabaseAdmin();
  const { data: acces } = idsEnfants.length
    ? await admin.from('acces_programmes').select('enfant_id, programme_id, programmes(titre, modules(lecons(id)))').in('enfant_id', idsEnfants)
    : { data: [] };
  const { data: faites } = idsEnfants.length
    ? await admin.from('progression').select('enfant_id, lecon_id').in('enfant_id', idsEnfants)
    : { data: [] };
  const parcours = (acces ?? []).map((a) => {
    const ids = new Set((a.programmes?.modules ?? []).flatMap((m) => m.lecons.map((l) => l.id)));
    const nb = (faites ?? []).filter((f) => f.enfant_id === a.enfant_id && ids.has(f.lecon_id)).length;
    return { ...a, prenom: enfants.find((e) => e.id === a.enfant_id)?.prenom, total: ids.size, nb };
  });

  const format = new Intl.DateTimeFormat('fr-FR', { timeZone: fuseau, weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
  const fuseauConnu = FUSEAUX.some(([v]) => v === fuseau);

  return (
    <main className="conteneur espace">
      <div className="planning-barre">
        <h1 style={{ fontSize: 34 }}>Bonjour{profil?.prenom ? ` ${profil.prenom}` : ''} !</h1>
        <form action={deconnexion}><button className="lien">Se déconnecter</button></form>
      </div>

      <section className="carte">
        <h2 style={{ fontSize: 22 }}>Prochaines <strong>séances</strong></h2>
        {!seances?.length && <p>Aucune séance prévue pour le moment.</p>}
        {seances?.map((s) => (
          <div key={s.id} className="seance">
            <div>
              <strong style={{ color: 'var(--titre)' }}>{s.enfants.prenom}</strong>
              <p className="petit" style={{ textTransform: 'capitalize' }}>{format.format(new Date(s.debut))} · {s.duree_min} min</p>
            </div>
            {s.zoom_lien
              ? <a href={s.zoom_lien} target="_blank" rel="noreferrer" className="bouton">Rejoindre sur Zoom</a>
              : <span className="petit">Le lien arrive bientôt.</span>}
          </div>
        ))}
      </section>

      {parcours.length > 0 && (
        <section className="carte">
          <h2 style={{ fontSize: 22 }}>Les <strong>programmes</strong></h2>
          {parcours.map((p) => (
            <div key={`${p.enfant_id}-${p.programme_id}`} className="seance">
              <div>
                <strong style={{ color: 'var(--titre)' }}>{p.prenom} · {p.programmes?.titre}</strong>
                <p className="petit">{p.nb} étape{p.nb > 1 ? 's' : ''} validée{p.nb > 1 ? 's' : ''} sur {p.total}</p>
              </div>
              <Link href={`/programmes/${p.programme_id}?enfant=${p.enfant_id}`} className="bouton">{p.nb ? 'Continuer' : 'Commencer'}</Link>
            </div>
          ))}
        </section>
      )}

      <div className="grille">
        <section className="carte">
          <h2 style={{ fontSize: 22 }}>Mes <strong>enfants</strong></h2>
          {enfants?.map((e) => <p key={e.id}><strong>{e.prenom}</strong>{e.niveau ? ` · ${e.niveau}` : ''}</p>)}
          <form action={ajouterEnfant} className="formulaire">
            <label htmlFor="prenom-enfant">Prénom</label>
            <input id="prenom-enfant" name="prenom" required />
            <label htmlFor="niveau-enfant">Classe</label>
            <input id="niveau-enfant" name="niveau" placeholder="CE1" />
            <button className="bouton bouton-contour">Ajouter un enfant</button>
          </form>
        </section>

        <section className="carte">
          <h2 style={{ fontSize: 22 }}>Mes <strong>informations</strong></h2>
          <form action={modifierProfil} className="formulaire">
            <label htmlFor="prenom-parent">Mon prénom</label>
            <input id="prenom-parent" name="prenom" defaultValue={profil?.prenom ?? ''} />
            <label htmlFor="pays">Pays où nous vivons</label>
            <input id="pays" name="pays" defaultValue={profil?.pays ?? ''} />
            <label htmlFor="fuseau">Heures affichées pour</label>
            <select id="fuseau" name="fuseau" defaultValue={fuseau}>
              {!fuseauConnu && <option value={fuseau}>{fuseau}</option>}
              {FUSEAUX.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
            <button className="bouton">Enregistrer</button>
          </form>
          <ChangerMotDePasse />
        </section>
      </div>
    </main>
  );
}
