import { supabaseServeur } from '@/lib/supabase/server';
import ListeAvis from '@/components/Avis';
import TrustpilotAvis from '@/components/TrustpilotAvis';

export default async function ListeAvisPage() {
  const supabase = await supabaseServeur();
  const { data: avis } = await supabase.from('temoignages').select('id, auteur, texte, note').eq('visible', true).order('ordre');
  const moyenne = avis?.length ? (avis.reduce((t, a) => t + a.note, 0) / avis.length).toFixed(1).replace('.0', '').replace('.', ',') : null;
  return (
    <div className="conteneur espace" style={{ paddingTop: 0 }}>
      {moyenne && <p style={{ fontSize: 18, color: 'var(--titre)' }}><strong>{moyenne} / 5</strong> sur {avis.length} avis de parents</p>}
      {avis?.length ? <ListeAvis avis={avis} /> : <p className="encart">Les avis arrivent bientôt.</p>}
      <TrustpilotAvis />
    </div>
  );
}
