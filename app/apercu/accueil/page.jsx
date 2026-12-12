import { redirect } from 'next/navigation';
import { utilisateurConnecte } from '@/lib/supabase/server';
import { chargerReglages, donneesAccueil } from '@/lib/site/charger';
import Apercu from '@/components/site/Apercu';

export const metadata = { title: 'Aperçu', robots: { index: false } };

export default async function ApercuAccueil() {
  const moi = await utilisateurConnecte();
  if (!moi) redirect('/connexion?suite=/admin/site');
  if (moi.profil?.role !== 'admin') redirect('/');
  const [{ accueil, theme }, donnees] = await Promise.all([chargerReglages(), donneesAccueil()]);
  return <Apercu accueil={accueil} theme={theme} donnees={donnees} />;
}
