import 'server-only';
import { cache } from 'react';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { supabaseServeur } from '@/lib/supabase/server';
import { PAGES, completerPageCle, completerTheme } from '@/lib/site/defauts';
import CatalogueBoutique from '@/components/site/pages/CatalogueBoutique';
import ListeProgrammes from '@/components/site/pages/ListeProgrammes';
import ListeAvisPage from '@/components/site/pages/ListeAvisPage';
import FormulaireContact from '@/components/site/pages/FormulaireContact';
import ReservationAppel from '@/components/site/pages/ReservationAppel';
import NiveauxEcole from '@/components/site/pages/NiveauxEcole';

const cleBase = (cle) => (cle === 'accueil' ? 'accueil' : `page:${cle}`);

// Lit les réglages publiés du site (une seule lecture par requête)
export const chargerReglages = cache(async () => {
  let v = {};
  try {
    const { data } = await supabaseAdmin().from('site_reglages').select('cle, valeur');
    v = Object.fromEntries((data ?? []).map((r) => [r.cle, r.valeur]));
  } catch { /* réglages par défaut */ }
  const pages = Object.fromEntries(Object.keys(PAGES).map((cle) => [cle, completerPageCle(cle, v[cleBase(cle)])]));
  return { pages, accueil: pages.accueil, theme: completerTheme(v.theme) };
});
export { cleBase };

// Chiffres réels du site : leçons et matières par classe, note moyenne des avis
export const statsSite = cache(async () => {
  const db = supabaseAdmin();
  const [{ data: progs }, { data: avis }] = await Promise.all([
    db.from('programmes').select('id, niveau, modules(titre, lecons(id))').eq('publie', true),
    db.from('temoignages').select('note').eq('visible', true),
  ]);
  const niveaux = {};
  let totalLecons = 0;
  for (const p of progs ?? []) {
    const lecons = p.modules.reduce((t, m) => t + m.lecons.length, 0);
    totalLecons += lecons;
    niveaux[p.niveau] = { id: p.id, lecons, matieres: p.modules.filter((m) => m.lecons.length).length };
  }
  const nb = (avis ?? []).length;
  const moyenne = nb ? (avis.reduce((t, a) => t + (a.note || 5), 0) / nb).toFixed(1).replace('.0', '').replace('.', ',') : null;
  return { niveaux, totalLecons, avisStats: { nb, moyenne } };
});

export async function donneesAccueil() {
  const supabase = supabaseAdmin();
  const [{ data: progs }, { data, count }] = await Promise.all([
    supabase.from('programmes').select('id, niveau').eq('publie', true),
    supabase.from('temoignages').select('id, auteur, texte, note, titre, pays, lien', { count: 'exact' }).eq('visible', true).order('ordre').limit(15),
  ]);
  return { ...(await statsSite()), idNiveau: Object.fromEntries((progs ?? []).map((p) => [p.niveau, p.id])), avis: data ?? [], nbAvis: count ?? (data ?? []).length };
}

// Données et contenu automatique de chaque page
export async function donneesPage(cle, params = {}) {
  if (cle === 'accueil') return donneesAccueil();
  return { ...(await statsSite()), ...(await donneesPageBrutes(cle, params)) };
}

async function donneesPageBrutes(cle, params) {
  if (cle === 'boutique') return { contenu: <CatalogueBoutique searchParams={params} /> };
  if (cle === 'programmes') return { contenu: <ListeProgrammes /> };
  if (cle === 'avis') return { contenu: <ListeAvisPage /> };
  if (cle === 'contact') return { contenu: <FormulaireContact envoye={params.envoye} erreur={params.erreur} sujet={params.sujet} /> };
  if (cle === 'appel-decouverte') return { contenu: <ReservationAppel /> };
  if (cle === 'sassouschool') {
    const supabase = await supabaseServeur();
    const { data } = await supabase.from('programmes').select('niveau, modules(titre, lecons(id))').eq('publie', true);
    const parNiveau = Object.fromEntries((data ?? []).map((p) => [p.niveau, p.modules.reduce((s, m) => s + m.lecons.length, 0)]));
    const totalLecons = Object.values(parNiveau).reduce((a, b) => a + b, 0);
    return { totalLecons, contenu: <NiveauxEcole parNiveau={parNiveau} /> };
  }
  return {};
}
