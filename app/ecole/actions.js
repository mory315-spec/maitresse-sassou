'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { utilisateurConnecte } from '@/lib/supabase/server';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { COOKIE_ENFANT, AVATARS, verifierEnfant } from '@/lib/ecole';
import { NIVEAUX } from '@/lib/niveaux';
import { reponseJuste } from '@/lib/reponses';
import { jourLocal } from '@/lib/temps';

const NIVEAUX_OK = NIVEAUX.map((n) => n.code);
const nettoyer = (v, max = 40) => String(v ?? '').trim().slice(0, max);

async function poserCookie(id) {
  (await cookies()).set(COOKIE_ENFANT, id, { path: '/', httpOnly: true, sameSite: 'lax', secure: true, maxAge: 60 * 60 * 24 * 365 });
}

export async function choisirEnfant(formData) {
  const enfant = await verifierEnfant(nettoyer(formData.get('enfant'), 60));
  if (!enfant) redirect('/ecole/choisir');
  await poserCookie(enfant.id);
  redirect(formData.get('suite') === 'parent' ? '/ecole/parent' : '/ecole');
}

export async function ajouterEnfant(formData) {
  const moi = await utilisateurConnecte();
  if (!moi) redirect('/connexion?suite=/ecole');
  const prenom = nettoyer(formData.get('prenom'));
  const niveau = nettoyer(formData.get('niveau'), 5);
  const avatar = AVATARS.includes(formData.get('avatar')) ? formData.get('avatar') : 'renard';
  if (!prenom || !NIVEAUX_OK.includes(niveau)) redirect('/ecole/parent/ajouter?erreur=1');
  const { data } = await supabaseAdmin().from('enfants').insert({ parent_id: moi.user.id, prenom, niveau, avatar, email_parent: moi.profil?.email ?? null }).select('id').single();
  if (data) await poserCookie(data.id);
  revalidatePath('/ecole', 'layout');
  redirect(formData.get('suite') === 'parent' ? '/ecole/parent' : '/ecole');
}

export async function modifierEnfant(formData) {
  const enfant = await verifierEnfant(nettoyer(formData.get('enfant'), 60));
  if (!enfant) redirect('/ecole/parent');
  const maj = {};
  const prenom = nettoyer(formData.get('prenom'));
  if (prenom) maj.prenom = prenom;
  const niveau = nettoyer(formData.get('niveau'), 5);
  if (NIVEAUX_OK.includes(niveau)) maj.niveau = niveau;
  if (AVATARS.includes(formData.get('avatar'))) maj.avatar = formData.get('avatar');
  const objectif = Number(formData.get('objectif'));
  if (Number.isInteger(objectif) && objectif >= 1 && objectif <= 20) maj.objectif_semaine = objectif;
  if (Object.keys(maj).length) await supabaseAdmin().from('enfants').update(maj).eq('id', enfant.id);
  revalidatePath('/ecole', 'layout');
  redirect(`${nettoyer(formData.get('retour'), 80) || '/ecole/profil'}?ok=1`);
}

// Avancement dans une leçon (étape atteinte sur le nombre total d'étapes)
export async function noterAvancement({ enfantId, leconId, etape, total }) {
  const enfant = await verifierEnfant(enfantId);
  if (!enfant || !Number.isInteger(etape) || !Number.isInteger(total) || total < 1) return;
  await supabaseAdmin().from('lecons_en_cours').upsert({ enfant_id: enfant.id, lecon_id: leconId, etape: Math.min(etape, total), total, maj_le: new Date().toISOString() });
}

// Corrige une question : renvoie juste/faux, la bonne réponse et rien d'autre
export async function corrigerQuestion({ enfantId, leconId, index, reponse }) {
  const enfant = await verifierEnfant(enfantId);
  if (!enfant) return { erreur: 'Connexion nécessaire.' };
  const { data: lecon } = await supabaseAdmin().from('lecons').select('quiz').eq('id', leconId).maybeSingle();
  const q = (lecon?.quiz ?? [])[index];
  if (!q) return { erreur: 'Question introuvable.' };
  return { juste: reponseJuste(reponse, q.bonne), bonne: q.bonne };
}

// Fin du quiz : enregistre le résultat (premier essai = justes du premier coup) et valide la leçon
export async function terminerLecon({ enfantId, leconId, justesPremierCoup, total }) {
  const enfant = await verifierEnfant(enfantId);
  if (!enfant) return { erreur: 'Connexion nécessaire.' };
  const db = supabaseAdmin();
  const { data: lecon } = await db.from('lecons').select('quiz').eq('id', leconId).maybeSingle();
  if (!lecon) return { erreur: 'Leçon introuvable.' };
  const nb = (lecon.quiz ?? []).length;
  const justes = Math.max(0, Math.min(nb, Number(justesPremierCoup) || 0));
  if (nb) await db.from('resultats_quiz').insert({ enfant_id: enfant.id, lecon_id: leconId, justes, total: nb });
  const { data: deja } = await db.from('progression').select('lecon_id').eq('enfant_id', enfant.id).eq('lecon_id', leconId).maybeSingle();
  if (!deja) await db.from('progression').insert({ enfant_id: enfant.id, lecon_id: leconId, score: nb ? justes : null, terminee_le: new Date().toISOString() });
  await db.from('lecons_en_cours').upsert({ enfant_id: enfant.id, lecon_id: leconId, etape: Number(total) || 1, total: Number(total) || 1, maj_le: new Date().toISOString() });
  revalidatePath('/ecole', 'layout');
  return { ok: true };
}

// Temps passé (envoyé par tranches, au plus 2 minutes à la fois)
export async function ajouterTemps({ enfantId, secondes }) {
  const enfant = await verifierEnfant(enfantId);
  const s = Math.round(Number(secondes));
  if (!enfant || !Number.isFinite(s) || s <= 0) return;
  await supabaseAdmin().rpc('ajouter_temps', { p_enfant: enfant.id, p_jour: jourLocal(new Date(), enfant.fuseau), p_secondes: Math.min(s, 120) });
}
