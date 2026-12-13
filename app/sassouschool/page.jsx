import RenduSections from '@/components/site/RenduSections';
import { chargerReglages, donneesPage } from '@/lib/site/charger';

export const metadata = {
  title: 'SassouSchool',
  description: "SassouSchool, les programmes en ligne de Maîtresse Sassou : du CP au CM2, des leçons claires et des quiz pour que ton enfant avance à son rythme, où qu'il vive.",
};
export const dynamic = 'force-dynamic';

// Page composée de sections modifiables dans le back-office (Site Internet)
export default async function SassouSchool({ searchParams }) {
  const params = (await searchParams) ?? {};
  const [{ pages }, donnees] = await Promise.all([chargerReglages(), donneesPage('sassouschool', params)]);
  return <RenduSections sections={pages['sassouschool']} donnees={donnees} />;
}
