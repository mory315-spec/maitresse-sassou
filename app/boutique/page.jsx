import RenduSections from '@/components/site/RenduSections';
import { chargerReglages, donneesPage } from '@/lib/site/charger';

export const metadata = { title: 'Boutique' };
export const dynamic = 'force-dynamic';

// Page composée de sections modifiables dans le back-office (Site Internet)
export default async function Boutique({ searchParams }) {
  const params = (await searchParams) ?? {};
  const [{ pages }, donnees] = await Promise.all([chargerReglages(), donneesPage('boutique', params)]);
  return <RenduSections sections={pages['boutique']} donnees={donnees} />;
}
