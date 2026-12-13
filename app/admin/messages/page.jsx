import { redirect } from 'next/navigation';
import { utilisateurConnecte } from '@/lib/supabase/server';
import { supabaseAdmin } from '@/lib/supabase/admin';

export const metadata = { title: 'Messages et commandes' };
export const dynamic = 'force-dynamic';

export default async function Messages() {
  const moi = await utilisateurConnecte();
  if (moi?.profil?.role !== 'admin') redirect('/connexion?suite=/admin/messages');
  const { data } = await supabaseAdmin().from('messages_contact').select('*').order('cree_le', { ascending: false }).limit(200);
  const date = new Intl.DateTimeFormat('fr-FR', { timeZone: 'Asia/Dubai', dateStyle: 'medium', timeStyle: 'short' });
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 900 }}>
      <h1 style={{ fontSize: 30 }}>Messages et <strong>commandes</strong></h1>
      <p className="petit">Les demandes envoyées depuis le formulaire de contact et les commandes de livrets.</p>
      {!data?.length && <p className="encart">Aucun message pour le moment.</p>}
      {data?.map((m) => (
        <article key={m.id} className="carte" style={{ padding: 20, gap: 6 }}>
          <p className="petit">{date.format(new Date(m.cree_le))}{m.pays ? ` · ${m.pays}` : ''}</p>
          <h2 style={{ fontSize: 18, fontWeight: 800 }}>{m.sujet || 'Message'}</h2>
          <p><strong>{m.nom}</strong> · <a href={`mailto:${m.email}`}>{m.email}</a></p>
          <p style={{ whiteSpace: 'pre-line' }}>{m.message}</p>
        </article>
      ))}
    </div>
  );
}
