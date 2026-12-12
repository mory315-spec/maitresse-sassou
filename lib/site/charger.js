import 'server-only';
import { cache } from 'react';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { completerPage, completerTheme } from '@/lib/site/defauts';

// Lit les réglages publiés du site (une seule lecture par requête)
export const chargerReglages = cache(async () => {
  try {
    const { data } = await supabaseAdmin().from('site_reglages').select('cle, valeur');
    const v = Object.fromEntries((data ?? []).map((r) => [r.cle, r.valeur]));
    return { accueil: completerPage(v.accueil), theme: completerTheme(v.theme) };
  } catch {
    return { accueil: completerPage(null), theme: completerTheme(null) };
  }
});

export async function donneesAccueil() {
  const supabase = supabaseAdmin();
  const [{ data: progs }, { data, count }] = await Promise.all([
    supabase.from('programmes').select('id, niveau').eq('publie', true),
    supabase.from('temoignages').select('id, auteur, texte, note, titre, pays, lien', { count: 'exact' }).eq('visible', true).order('ordre').limit(15),
  ]);
  return { idNiveau: Object.fromEntries((progs ?? []).map((p) => [p.niveau, p.id])), avis: data ?? [], nbAvis: count ?? (data ?? []).length };
}
