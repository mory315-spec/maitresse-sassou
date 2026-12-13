import RenduSections from '@/components/site/RenduSections';
import { chargerReglages, donneesAccueil } from '@/lib/site/charger';

export const dynamic = 'force-dynamic';

// L'accueil se compose des sections réglées dans le back-office (Site Internet)
export default async function Accueil() {
  const [{ accueil }, donnees] = await Promise.all([chargerReglages(), donneesAccueil()]);
  return <RenduSections sections={accueil} donnees={donnees} decor />;
}
