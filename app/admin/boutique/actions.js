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
const centimes = (t) => Math.round(parseFloat(t.replace(/\s/g, '').replace(',', '.')) * 100) || 0;

function lire(f) {
  const type = txt(f, 'type');
  return {
    type: ['livret', 'programme', 'seance', 'forfait'].includes(type) ? type : 'livret',
    titre: txt(f, 'titre'),
    description: txt(f, 'description') || null,
    niveau: txt(f, 'niveau') || null,
    prix_centimes: centimes(txt(f, 'prix')),
    programme_id: txt(f, 'programme_id') || null,
    actif: f.get('actif') === 'on',
  };
}

export async function creerProduit(f) {
  const base = await db();
  await base.from('produits').insert(lire(f));
  revalidatePath('/admin/boutique'); revalidatePath('/boutique');
}

export async function majProduit(f) {
  const base = await db();
  await base.from('produits').update(lire(f)).eq('id', txt(f, 'id'));
  revalidatePath('/admin/boutique'); revalidatePath('/boutique');
}
