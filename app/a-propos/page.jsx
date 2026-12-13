import RenduSections from '@/components/site/RenduSections';
import { chargerReglages, donneesPage } from '@/lib/site/charger';

export const metadata = {
  title: 'À propos',
  description: "Maîtresse Sassou, enseignante spécialisée dans la scolarité des enfants français expatriés, et maman expatriée.",
};
export const dynamic = 'force-dynamic';

// Page composée de sections modifiables dans le back-office (Site Internet)
export default async function APropos({ searchParams }) {
  const params = (await searchParams) ?? {};
  const [{ pages }, donnees] = await Promise.all([chargerReglages(), donneesPage('a-propos', params)]);
  return <RenduSections sections={pages['a-propos']} donnees={donnees} />;
}
