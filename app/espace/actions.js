'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { supabaseServeur } from '@/lib/supabase/server';

async function connecte() {
  const supabase = await supabaseServeur();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Connexion nécessaire.');
  return { supabase, user };
}

export async function ajouterEnfant(formData) {
  const { supabase, user } = await connecte();
  const prenom = String(formData.get('prenom') || '').trim();
  if (!prenom) return;
  await supabase.from('enfants').insert({ parent_id: user.id, prenom, niveau: String(formData.get('niveau') || '').trim() || null });
  revalidatePath('/espace');
}

export async function modifierProfil(formData) {
  const { supabase, user } = await connecte();
  const fuseau = String(formData.get('fuseau') || '');
  const valide = Intl.supportedValuesOf('timeZone').includes(fuseau);
  await supabase.from('profils').update({
    prenom: String(formData.get('prenom') || '').trim() || null,
    pays: String(formData.get('pays') || '').trim() || null,
    ...(valide ? { fuseau } : {}),
  }).eq('id', user.id);
  revalidatePath('/espace');
}

export async function deconnexion(formData) {
  const { supabase } = await connecte();
  await supabase.auth.signOut();
  const vers = formData?.get?.('vers');
  redirect(vers === 'admin' ? '/connexion?suite=/admin' : vers === 'ecole' ? '/connexion?suite=/ecole' : '/');
}
