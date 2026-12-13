import { supabaseAdmin } from '@/lib/supabase/admin';
import ChoixAppel from '@/components/ChoixAppel';
import { CONTACT } from '@/lib/contact';

export default async function ReservationAppel() {
  const { data } = await supabaseAdmin().from('creneaux')
    .select('id, debut, duree_min')
    .eq('type', 'decouverte').eq('statut', 'libre')
    .gt('debut', new Date(Date.now() + 3600_000).toISOString())
    .lt('debut', new Date(Date.now() + 45 * 86400_000).toISOString())
    .order('debut').limit(200);
  return (
    <div className="conteneur" style={{ paddingBottom: 80, maxWidth: 820 }}>
      <ChoixAppel creneaux={data ?? []} whatsapp={CONTACT.whatsapp} />
    </div>
  );
}
