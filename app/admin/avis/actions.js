'use server';

import { revalidatePath } from 'next/cache';
import { utilisateurConnecte } from '@/lib/supabase/server';
import { supabaseAdmin } from '@/lib/supabase/admin';

async function db() {
  const moi = await utilisateurConnecte();
  if (moi?.profil?.role !== 'admin') throw new Error('Accès réservé.');
  return supabaseAdmin();
}
const txt = (f, k) => String(f.get(k) ?? '').trim();
const rafraichir = () => { revalidatePath('/admin/avis'); revalidatePath('/'); revalidatePath('/avis'); };

// Coller plusieurs avis d'un coup : un avis par bloc, séparés par une ligne vide.
// Première ligne = prénom ou « Maman de … », lignes suivantes = le texte.
export async function importerAvis(f) {
  const base = await db();
  const { data: dernier } = await base.from('temoignages').select('ordre').order('ordre', { ascending: false }).limit(1);
  let ordre = (dernier?.[0]?.ordre ?? -1) + 1;
  const lignes = txt(f, 'avis').split(/\n\s*\n/).map((b) => b.split('\n').map((l) => l.trim()).filter(Boolean))
    .filter((b) => b.length >= 2).map(([auteur, ...texte]) => ({ auteur, texte: texte.join(' '), ordre: ordre++ }));
  if (lignes.length) await base.from('temoignages').insert(lignes);
  rafraichir();
}

export async function majAvis(f) {
  const base = await db();
  await base.from('temoignages').update({
    auteur: txt(f, 'auteur'), texte: txt(f, 'texte'), visible: f.get('visible') === 'on',
    ordre: parseInt(txt(f, 'ordre'), 10) || 0,
    titre: txt(f, 'titre') || null, pays: txt(f, 'pays') || null,
    note: Math.min(5, Math.max(1, parseInt(txt(f, 'note'), 10) || 5)),
    lien: /^https:\/\/([a-z]+\.)?trustpilot\.com\//.test(txt(f, 'lien')) ? txt(f, 'lien') : null,
  }).eq('id', txt(f, 'id'));
  rafraichir();
}

export async function supprimerAvis(f) {
  const base = await db();
  await base.from('temoignages').delete().eq('id', txt(f, 'id'));
  rafraichir();
}
