import RenduSections from '@/components/site/RenduSections';
import { chargerReglages, donneesPage } from '@/lib/site/charger';

export const metadata = {
  title: 'Services',
  description: "Cours particuliers en ligne pour les enfants expatriés : écriture, lecture, soutien scolaire du CP au CM2 et lecture en anglais.",
};
export const dynamic = 'force-dynamic';

// Page composée de sections modifiables dans le back-office (Site Internet)
export default async function Services({ searchParams }) {
  const params = (await searchParams) ?? {};
  const [{ pages }, donnees] = await Promise.all([chargerReglages(), donneesPage('services', params)]);
  return <RenduSections sections={pages['services']} donnees={donnees} />;
}
