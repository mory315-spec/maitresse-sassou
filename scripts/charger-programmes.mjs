// Charge le contenu des programmes CP → CM2 dans Supabase (à lancer une seule fois).
// Usage : node scripts/charger-programmes.mjs   (utilise NEXT_PUBLIC_SUPABASE_URL et SUPABASE_SERVICE_ROLE_KEY)
import { readFile } from 'node:fs/promises';
import { createClient } from '@supabase/supabase-js';

const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });
const data = JSON.parse(await readFile(new URL('./programmes-cp-cm2.json', import.meta.url), 'utf8'));
let ajoutees = 0;

for (const bloc of data) {
  const { data: prog, error: e1 } = await db.from('programmes').select('id').eq('niveau', bloc.niveau).single();
  if (e1) throw new Error(`Programme ${bloc.niveau} introuvable : ${e1.message}`);
  let { data: mod } = await db.from('modules').select('id').eq('programme_id', prog.id).eq('titre', bloc.module).maybeSingle();
  if (!mod) {
    const r = await db.from('modules').insert({ programme_id: prog.id, titre: bloc.module, ordre: bloc.ordre }).select('id').single();
    if (r.error) throw r.error;
    mod = r.data;
  }
  const { count } = await db.from('lecons').select('id', { count: 'exact', head: true }).eq('module_id', mod.id);
  if (count > 0) { console.log(`${bloc.niveau} ${bloc.module} : déjà rempli, ignoré`); continue; }
  const lignes = bloc.lecons.map((l, i) => ({ module_id: mod.id, titre: l.titre, texte: l.texte, quiz: l.quiz, ordre: i }));
  const { error } = await db.from('lecons').insert(lignes);
  if (error) throw error;
  ajoutees += lignes.length;
  console.log(`${bloc.niveau} ${bloc.module} : ${lignes.length} étapes ajoutées`);
}
console.log(`Terminé : ${ajoutees} étapes ajoutées.`);
