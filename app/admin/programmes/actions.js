'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { utilisateurConnecte } from '@/lib/supabase/server';
import { supabaseAdmin } from '@/lib/supabase/admin';

async function db() {
  const moi = await utilisateurConnecte();
  if (moi?.profil?.role !== 'admin') throw new Error('Accès réservé.');
  return supabaseAdmin();
}
const txt = (f, k) => String(f.get(k) ?? '').trim();
const rafraichir = (id) => { revalidatePath('/admin/programmes'); revalidatePath('/programmes'); if (id) revalidatePath(`/programmes/${id}`); };

// "Titre | https://lien" une ressource par ligne ; seuls les liens https sont gardés
function lireRessources(texte) {
  return texte.split('\n').map((l) => l.split('|').map((x) => x.trim())).filter(([t, u]) => t && /^https:\/\//.test(u ?? ''))
    .map(([titre, url]) => ({ titre, url }));
}

// Un exercice par ligne :
//   "Question ? | bonne réponse | mauvaise | mauvaise"  -> choix multiple
//   "Question ? | bonne réponse"                        -> réponse à écrire
function lireQuiz(texte) {
  return texte.split('\n').map((l) => l.split('|').map((x) => x.trim()).filter(Boolean))
    .filter((p) => p.length >= 2).map(([question, bonne, ...mauvaises]) => ({ question, bonne, mauvaises }));
}

async function prochainOrdre(base, table, champ, valeur) {
  const { data } = await base.from(table).select('ordre').eq(champ, valeur).order('ordre', { ascending: false }).limit(1);
  return (data?.[0]?.ordre ?? -1) + 1;
}

export async function creerProgramme(f) {
  const base = await db();
  const { data } = await base.from('programmes').insert({ titre: txt(f, 'titre') || 'Nouveau programme', description: txt(f, 'description') || null }).select('id').single();
  rafraichir();
  redirect(`/admin/programmes?p=${data.id}`);
}

export async function majProgramme(f) {
  const base = await db();
  const id = txt(f, 'id');
  const niveau = ['CP', 'CE1', 'CE2', 'CM1', 'CM2'].includes(txt(f, 'niveau')) ? txt(f, 'niveau') : null;
  await base.from('programmes').update({ niveau, titre: txt(f, 'titre'), description: txt(f, 'description') || null, publie: f.get('publie') === 'on' }).eq('id', id);
  rafraichir(id);
}

export async function creerModule(f) {
  const base = await db();
  const programme_id = txt(f, 'programme_id');
  await base.from('modules').insert({ programme_id, titre: txt(f, 'titre') || 'Nouveau module', ordre: await prochainOrdre(base, 'modules', 'programme_id', programme_id) });
  rafraichir(programme_id);
}

export async function majModule(f) {
  const base = await db();
  await base.from('modules').update({ titre: txt(f, 'titre') }).eq('id', txt(f, 'id'));
  rafraichir(txt(f, 'programme_id'));
}

export async function creerLecon(f) {
  const base = await db();
  const module_id = txt(f, 'module_id');
  await base.from('lecons').insert({ module_id, titre: txt(f, 'titre') || 'Nouvelle leçon', ordre: await prochainOrdre(base, 'lecons', 'module_id', module_id) });
  rafraichir(txt(f, 'programme_id'));
}

export async function majLecon(f) {
  const base = await db();
  await base.from('lecons').update({
    titre: txt(f, 'titre'),
    video_url: txt(f, 'video_url') || null,
    texte: txt(f, 'texte') || null,
    ressources: lireRessources(txt(f, 'ressources')),
    quiz: lireQuiz(txt(f, 'quiz')),
  }).eq('id', txt(f, 'id'));
  rafraichir(txt(f, 'programme_id'));
}

// Supprime un module ou une leçon (table = "modules" | "lecons")
export async function supprimer(f) {
  const base = await db();
  const table = txt(f, 'table');
  if (!['modules', 'lecons'].includes(table)) return;
  await base.from(table).delete().eq('id', txt(f, 'id'));
  rafraichir(txt(f, 'programme_id'));
}

// Monte ou descend un module ou une leçon en échangeant son ordre avec son voisin
export async function deplacer(f) {
  const base = await db();
  const table = txt(f, 'table');
  const parent = table === 'modules' ? 'programme_id' : table === 'lecons' ? 'module_id' : null;
  if (!parent) return;
  const { data: el } = await base.from(table).select(`id, ordre, ${parent}`).eq('id', txt(f, 'id')).single();
  if (!el) return;
  const monter = txt(f, 'sens') === 'haut';
  const { data: voisins } = await base.from(table).select('id, ordre').eq(parent, el[parent])
    [monter ? 'lt' : 'gt']('ordre', el.ordre).order('ordre', { ascending: !monter }).limit(1);
  const v = voisins?.[0];
  if (!v) return;
  await base.from(table).update({ ordre: v.ordre }).eq('id', el.id);
  await base.from(table).update({ ordre: el.ordre }).eq('id', v.id);
  rafraichir(txt(f, 'programme_id'));
}

// Donne l'accès à un élève (c'est lui qui suit le programme)
export async function donnerAcces(f) {
  const base = await db();
  const programme_id = txt(f, 'programme_id');
  const enfant_id = txt(f, 'enfant_id');
  if (enfant_id) await base.from('acces_programmes').upsert({ enfant_id, programme_id });
  rafraichir(programme_id);
}

export async function retirerAcces(f) {
  const base = await db();
  const programme_id = txt(f, 'programme_id');
  await base.from('acces_programmes').delete().eq('programme_id', programme_id).eq('enfant_id', txt(f, 'enfant_id'));
  rafraichir(programme_id);
}
