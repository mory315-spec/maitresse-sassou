import { supabaseAdmin } from '@/lib/supabase/admin';
import ChoixAppel from '@/components/ChoixAppel';
import { CONTACT } from '@/lib/contact';

export const metadata = {
  title: 'Appel découverte gratuit',
  description: 'Réserve un appel gratuit de 15 minutes avec Maîtresse Sassou pour parler de ton enfant.',
};
export const dynamic = 'force-dynamic';

export default async function AppelDecouverte() {
  const { data } = await supabaseAdmin().from('creneaux')
    .select('id, debut, duree_min')
    .eq('type', 'decouverte').eq('statut', 'libre')
    .gt('debut', new Date(Date.now() + 3600_000).toISOString())
    .lt('debut', new Date(Date.now() + 45 * 86400_000).toISOString())
    .order('debut').limit(200);

  return (
    <main className="conteneur" style={{ paddingBottom: 80, maxWidth: 820 }}>
      <p className="surtitre">Gratuit · 15 minutes · sans engagement</p>
      <h1>Réserve ton <strong>appel découverte</strong></h1>
      <p>On fait connaissance sur Zoom : tu me parles de ton enfant, de son école et de ses besoins, et je te propose la meilleure façon de l'accompagner.</p>
      <ChoixAppel creneaux={data ?? []} whatsapp={CONTACT.whatsapp} />
    </main>
  );
}
