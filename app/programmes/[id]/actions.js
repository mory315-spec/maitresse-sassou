'use server';

import { revalidatePath } from 'next/cache';
import { supabaseServeur } from '@/lib/supabase/server';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { chargerParcours, etapesValidees, premiereOuverte } from '@/lib/parcours';
import { reponseJuste } from '@/lib/reponses';

// Accès libre : corrige le quiz sans rien enregistrer
export async function corrigerQuiz({ leconId, reponses }) {
  const { data: lecon } = await supabaseAdmin().from('lecons').select('quiz').eq('id', leconId).maybeSingle();
  const quiz = lecon?.quiz ?? [];
  const justes = quiz.filter((q, i) => reponseJuste(reponses?.[i], q.bonne)).length;
  const resultat = { fautes: quiz.length - justes, total: quiz.length };
  if (justes === quiz.length) return { ok: true, message: 'Bravo, tout est juste !', ...resultat };
  return { ok: false, message: `${justes} bonne${justes > 1 ? 's' : ''} réponse${justes > 1 ? 's' : ''} sur ${quiz.length}. Relis la leçon et réessaie.`, ...resultat };
}

// L'enfant valide une étape : on vérifie qu'elle est débloquée et que toutes les réponses du quiz sont justes
export async function validerEtape({ programmeId, enfantId, leconId, reponses }) {
  const supabase = await supabaseServeur();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { ok: false, message: 'Connexion nécessaire.' };

  const db = supabaseAdmin();
  const { data: enfant } = await db.from('enfants').select('id').eq('id', enfantId).eq('parent_id', user.id).maybeSingle();
  const { data: acces } = await db.from('acces_programmes').select('enfant_id').eq('enfant_id', enfantId).eq('programme_id', programmeId).maybeSingle();
  if (!enfant || !acces) return { ok: false, message: 'Accès refusé.' };

  const parcours = await chargerParcours(programmeId);
  const validees = await etapesValidees(enfantId);
  const index = parcours?.etapes.findIndex((e) => e.id === leconId) ?? -1;
  if (index === -1) return { ok: false, message: 'Étape introuvable.' };
  if (validees.has(leconId)) return { ok: true, message: 'Étape déjà validée.' };
  if (index > premiereOuverte(parcours.etapes, validees)) return { ok: false, message: 'Valide d\'abord les étapes précédentes.' };

  const { data: lecon } = await db.from('lecons').select('quiz').eq('id', leconId).single();
  const quiz = lecon?.quiz ?? [];
  const justes = quiz.filter((q, i) => reponseJuste(reponses?.[i], q.bonne)).length;
  if (justes < quiz.length) {
    return { ok: false, fautes: quiz.length - justes, total: quiz.length, message: `${justes} bonne${justes > 1 ? 's' : ''} réponse${justes > 1 ? 's' : ''} sur ${quiz.length}. Relis la leçon et réessaie.` };
  }

  await db.from('progression').upsert({ enfant_id: enfantId, lecon_id: leconId, score: quiz.length ? justes : null });
  revalidatePath(`/programmes/${programmeId}`);
  revalidatePath('/espace');
  return { ok: true, fautes: 0, total: quiz.length, message: index === parcours.etapes.length - 1 ? 'Bravo, tu as terminé tout le programme !' : 'Bravo ! L\'étape suivante est débloquée.' };
}
