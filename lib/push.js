import 'server-only';
import { setVapidDetails, sendNotification } from 'web-push';
import { supabaseAdmin } from '@/lib/supabase/admin';

export async function notifierAdmin({ title, body, tag, url = '/admin' }) {
  const publicKey = process.env.VAPID_PUBLIC_KEY;
  const privateKey = process.env.VAPID_PRIVATE_KEY;
  if (!publicKey || !privateKey) return { ok: false, raison: 'VAPID non configuré' };
  setVapidDetails(`mailto:${process.env.CONTACT_EMAIL || 'contact@maitresse-sassou.com'}`, publicKey, privateKey);
  const db = supabaseAdmin();
  const { data: abonnements, error } = await db.from('push_abonnements')
    .select('id, endpoint, cle_p256dh, cle_auth');
  if (error || !abonnements?.length) return { ok: false, raison: error?.message || 'Aucun appareil abonné' };

  let envoyes = 0;
  await Promise.all(abonnements.map(async (a) => {
    try {
      await sendNotification({ endpoint: a.endpoint, keys: { p256dh: a.cle_p256dh, auth: a.cle_auth } },
        JSON.stringify({ title, body, tag, url }), { TTL: 3600 });
      envoyes++;
    } catch (erreur) {
      if ([404, 410].includes(erreur?.statusCode)) await db.from('push_abonnements').delete().eq('id', a.id);
    }
  }));
  return { ok: envoyes > 0, envoyes };
}

export async function notifierCours(creneauId, evenement = 'réservé') {
  const { data: c } = await supabaseAdmin().from('creneaux')
    .select('debut, type, contact, enfants(prenom)')
    .eq('id', creneauId).maybeSingle();
  if (!c) return { ok: false };
  const nom = c.type === 'decouverte' ? c.contact?.prenom || 'Parent' : c.enfants?.prenom || 'Élève';
  const quand = new Intl.DateTimeFormat('fr-FR', { timeZone: 'Asia/Dubai', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }).format(new Date(c.debut));
  return notifierAdmin({ title: `${c.type === 'decouverte' ? 'Appel' : 'Cours'} ${evenement}`, body: `${nom} · ${quand} (Dubaï)`, tag: `cours-${creneauId}-${evenement}`, url: '/admin' });
}
