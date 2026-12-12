import 'server-only';
import { supabaseAdmin } from '@/lib/supabase/admin';

// Charge un programme dans l'ordre : modules puis leçons (liste « à plat » = les étapes)
export async function chargerParcours(programmeId) {
  const { data: p } = await supabaseAdmin().from('programmes')
    .select('id, niveau, titre, modules(id, titre, ordre, lecons(id, titre, ordre))')
    .eq('id', programmeId).single();
  if (!p) return null;
  const modules = [...p.modules].sort((a, b) => a.ordre - b.ordre)
    .map((m) => ({ ...m, lecons: [...m.lecons].sort((a, b) => a.ordre - b.ordre) }));
  const etapes = modules.flatMap((m) => m.lecons.map((l) => ({ ...l, module: m.titre })));
  return { ...p, modules, etapes };
}

// Étapes validées par un enfant
export async function etapesValidees(enfantId) {
  const { data } = await supabaseAdmin().from('progression').select('lecon_id').eq('enfant_id', enfantId);
  return new Set((data ?? []).map((x) => x.lecon_id));
}

// Index de la première étape non validée (= la plus loin où l'enfant peut aller)
export function premiereOuverte(etapes, validees) {
  const i = etapes.findIndex((e) => !validees.has(e.id));
  return i === -1 ? etapes.length - 1 : i;
}

// Mélange stable (même ordre à chaque affichage d'une même question)
export function melanger(liste, graine) {
  let h = 0;
  for (const c of graine) h = (h * 31 + c.charCodeAt(0)) | 0;
  return liste.map((x, i) => ({ x, k: Math.sin(h + i * 97) })).sort((a, b) => a.k - b.k).map((o) => o.x);
}
