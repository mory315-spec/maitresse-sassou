import { notFound, redirect } from 'next/navigation';
import { utilisateurConnecte } from '@/lib/supabase/server';
import { chargerReglages, donneesPage } from '@/lib/site/charger';
import { PAGES } from '@/lib/site/defauts';
import Apercu from '@/components/site/Apercu';

export const metadata = { title: 'Aperçu', robots: { index: false } };
export const dynamic = 'force-dynamic';

export default async function ApercuPage({ params }) {
  const { page } = await params;
  if (!PAGES[page]) notFound();
  const moi = await utilisateurConnecte();
  if (!moi) redirect('/connexion?suite=/admin/site');
  if (moi.profil?.role !== 'admin') redirect('/');
  const [{ pages, theme }, donnees] = await Promise.all([chargerReglages(), donneesPage(page, {})]);
  return <Apercu page={page} pages={pages} theme={theme} donnees={donnees} />;
}
