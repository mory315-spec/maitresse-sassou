import { supabaseServeur } from '@/lib/supabase/server';
import ListeAvis from '@/components/Avis';
import TrustpilotAvis from '@/components/TrustpilotAvis';

export const metadata = { title: 'Avis des parents' };

export default async function PageAvis() {
  const supabase = await supabaseServeur();
  const { data: avis } = await supabase.from('temoignages').select('id, auteur, texte, note').eq('visible', true).order('ordre');
  const moyenne = avis?.length ? (avis.reduce((t, a) => t + a.note, 0) / avis.length).toFixed(1).replace('.0', '').replace('.', ',') : null;
  return (
    <main className="conteneur espace">
      <h1 style={{ fontSize: 44 }}>Ce que disent <strong>les parents</strong></h1>
      {moyenne && <p style={{ fontSize: 18, color: 'var(--titre)' }}><strong>{moyenne} / 5</strong> sur {avis.length} avis de parents</p>}
      {avis?.length ? <ListeAvis avis={avis} /> : <p className="encart">Les avis arrivent bientôt.</p>}
      <TrustpilotAvis />
    </main>
  );
}
