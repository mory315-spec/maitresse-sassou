import RenduSections from '@/components/site/RenduSections';
import { chargerReglages, donneesPage } from '@/lib/site/charger';

export const metadata = {
  title: 'Appel découverte gratuit',
  description: 'Réserve un appel gratuit de 15 minutes avec Maîtresse Sassou pour parler de ton enfant.',
};
export const dynamic = 'force-dynamic';

// Page composée de sections modifiables dans le back-office (Site Internet)
export default async function AppelDecouverte({ searchParams }) {
  const params = (await searchParams) ?? {};
  const [{ pages }, donnees] = await Promise.all([chargerReglages(), donneesPage('appel-decouverte', params)]);
  return <RenduSections sections={pages['appel-decouverte']} donnees={donnees} />;
}
