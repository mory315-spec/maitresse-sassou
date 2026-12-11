'use server';

import { after } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { creerReunion } from '@/lib/zoom';
import { emailAppelReserve } from '@/lib/email';
import { notifierCours } from '@/lib/push';

const court = (v, n) => String(v ?? '').trim().slice(0, n);

// Un parent réserve un appel découverte gratuit, sans compte
export async function reserverAppel(form) {
  if (court(form.site, 100)) return { ok: true }; // piège à robots
  const contact = {
    prenom: court(form.prenom, 60),
    email: court(form.email, 120).toLowerCase(),
    telephone: court(form.telephone, 40),
    enfant: court(form.enfant, 60),
    niveau: court(form.niveau, 20),
    message: court(form.message, 600),
    fuseau: court(form.fuseau, 60) || 'Asia/Dubai',
  };
  if (!contact.prenom || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email)) {
    return { ok: false, erreur: 'Merci d\'indiquer ton prénom et une adresse e-mail valide.' };
  }
  const db = supabaseAdmin();
  // Réservation atomique : seulement si le créneau est encore libre et dans le futur
  const { data: pris } = await db.from('creneaux')
    .update({ statut: 'reserve', contact })
    .eq('id', form.creneauId).eq('statut', 'libre').eq('type', 'decouverte')
    .gt('debut', new Date(Date.now() + 3600_000).toISOString())
    .select('id, debut, duree_min').maybeSingle();
  if (!pris) return { ok: false, erreur: 'Ce créneau vient d\'être pris. Choisis-en un autre.' };

  try {
    const zoom = await creerReunion({ sujet: `Appel découverte avec ${contact.prenom} — Maîtresse Sassou`, debut: pris.debut, dureeMin: pris.duree_min, fuseau: contact.fuseau });
    await db.from('creneaux').update({ zoom_id: zoom.id, zoom_lien: zoom.lien }).eq('id', pris.id);
  } catch { /* Le lien pourra être créé depuis le planning */ }
  after(() => Promise.allSettled([emailAppelReserve(pris.id), notifierCours(pris.id)]));
  return { ok: true };
}
