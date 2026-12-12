import { redirect } from 'next/navigation';
import { utilisateurConnecte } from '@/lib/supabase/server';
import { chargerReglages } from '@/lib/site/charger';
import Editeur from '@/components/site/Editeur';
import './editeur.css';

export const metadata = { title: 'Site Internet' };

export default async function SiteInternet() {
  const moi = await utilisateurConnecte();
  if (!moi) redirect('/connexion?suite=/admin/site');
  if (moi.profil?.role !== 'admin') redirect('/espace');
  const { accueil, theme } = await chargerReglages();
  return <Editeur accueil={accueil} theme={theme} />;
}
