import RenduSections from '@/components/site/RenduSections';
import { chargerReglages, donneesPage } from '@/lib/site/charger';

export const metadata = { title: 'Programmes du CP au CM2' };
export const dynamic = 'force-dynamic';

// Page composée de sections modifiables dans le back-office (Site Internet)
export default async function Programmes({ searchParams }) {
  const params = (await searchParams) ?? {};
  const [{ pages }, donnees] = await Promise.all([chargerReglages(), donneesPage('programmes', params)]);
  return <RenduSections sections={pages['programmes']} donnees={donnees} />;
}
