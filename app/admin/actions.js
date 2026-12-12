'use server';

import { revalidatePath } from 'next/cache';
import { after } from 'next/server';
import { utilisateurConnecte } from '@/lib/supabase/server';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { creerReunion, supprimerReunion, deplacerReunion } from '@/lib/zoom';
import { localVersUtc } from '@/lib/temps';
import { emailSeanceReservee, emailSeanceAnnulee, emailSeanceDeplacee, emailAppelReserve, emailAdminSeance } from '@/lib/email';
import { notifierCours } from '@/lib/push';

const DUREES = { cours: 45, decouverte: 15 };

async function verifierAdmin() {
  const moi = await utilisateurConnecte();
  if (moi?.profil?.role !== 'admin') throw new Error('Accès réservé.');
  return moi.profil;
}

// Ouvre un ou plusieurs créneaux libres : heures = ["09:00", "10:00"]
export async function ouvrirCreneaux({ jour, heures, type }) {
  const profil = await verifierAdmin();
  const t = type === 'decouverte' ? 'decouverte' : 'cours';
  const lignes = heures.filter(Boolean).map((h) => ({
    debut: localVersUtc(`${jour}T${h}`, profil.fuseau).toISOString(),
    duree_min: DUREES[t], type: t,
  }));
  if (!lignes.length) return { ok: false, erreur: 'Aucune heure choisie.' };
  const { error } = await supabaseAdmin().from('creneaux').insert(lignes);
  revalidatePath('/admin');
  return error ? { ok: false, erreur: error.message } : { ok: true };
}

// Glisser-déposer : place un enfant sur un créneau libre et crée la réunion Zoom
export async function placerEnfant({ creneauId, enfantId }) {
  const profil = await verifierAdmin();
  const db = supabaseAdmin();
  const { data: c } = await db.from('creneaux').select('*').eq('id', creneauId).single();
  const { data: e } = await db.from('enfants').select('prenom').eq('id', enfantId).single();
  if (!c || !e) return { ok: false, erreur: 'Créneau ou élève introuvable.' };
  if (c.statut !== 'libre') return { ok: false, erreur: 'Ce créneau est déjà pris.' };
  if (c.type === 'decouverte') return { ok: false, erreur: 'Ce créneau est réservé aux appels découverte.' };

  // On réserve d'abord, pour éviter qu'un parent prenne le créneau en même temps
  const { data: pris } = await db.from('creneaux')
    .update({ statut: 'reserve', enfant_id: enfantId })
    .eq('id', creneauId).eq('statut', 'libre').select('id');
  if (!pris?.length) return { ok: false, erreur: 'Ce créneau vient d\'être pris.' };

  try {
    const zoom = await creerReunion({ sujet: `Séance avec ${e.prenom} — Maîtresse Sassou`, debut: c.debut, dureeMin: c.duree_min, fuseau: profil.fuseau });
    await db.from('creneaux').update({ zoom_id: zoom.id, zoom_lien: zoom.lien }).eq('id', creneauId);
  } catch (err) {
    // La séance reste réservée ; le lien pourra être recréé avec « Recréer le lien Zoom »
    after(() => Promise.allSettled([emailAdminSeance(creneauId), notifierCours(creneauId)]));
    revalidatePath('/admin');
    return { ok: false, creneauId, erreur: `Séance réservée, mais ${err.message}.` };
  }
  after(() => Promise.allSettled([emailSeanceReservee(creneauId), emailAdminSeance(creneauId), notifierCours(creneauId)]));
  revalidatePath('/admin');
  return { ok: true, creneauId };
}

export async function recreerZoom({ creneauId }) {
  const profil = await verifierAdmin();
  const db = supabaseAdmin();
  const { data: c } = await db.from('creneaux').select('*, enfants(prenom)').eq('id', creneauId).single();
  if (!c || c.statut !== 'reserve') return { ok: false, erreur: 'Créneau non réservé.' };
  try {
    const zoom = await creerReunion({ sujet: c.type === 'decouverte' ? `Appel découverte avec ${c.contact?.prenom ?? 'un parent'} — Maîtresse Sassou` : `Séance avec ${c.enfants?.prenom ?? 'un élève'} — Maîtresse Sassou`, debut: c.debut, dureeMin: c.duree_min, fuseau: profil.fuseau });
    await db.from('creneaux').update({ zoom_id: zoom.id, zoom_lien: zoom.lien }).eq('id', creneauId);
  } catch (err) {
    return { ok: false, erreur: err.message };
  }
  after(() => Promise.allSettled([
    c.type === 'decouverte' ? emailAppelReserve(creneauId) : emailSeanceReservee(creneauId),
    emailAdminSeance(creneauId, 'avec un nouveau lien Zoom'),
  ]));
  revalidatePath('/admin');
  return { ok: true };
}

export async function enregistrerZoomLien({ creneauId, lien }) {
  await verifierAdmin();
  let url;
  try { url = new URL(String(lien ?? '').trim()); } catch { return { ok: false, erreur: 'Entre un lien Zoom valide.' }; }
  if (url.protocol !== 'https:' || !(url.hostname === 'zoom.us' || url.hostname.endsWith('.zoom.us'))) {
    return { ok: false, erreur: 'Le lien doit venir de Zoom.' };
  }
  const db = supabaseAdmin();
  const { data: c } = await db.from('creneaux').update({ zoom_lien: url.toString() })
    .eq('id', creneauId).eq('statut', 'reserve').select('id, type').maybeSingle();
  if (!c) return { ok: false, erreur: 'Cours réservé introuvable.' };
  after(() => Promise.allSettled([
    c.type === 'decouverte' ? emailAppelReserve(creneauId) : emailSeanceReservee(creneauId),
    emailAdminSeance(creneauId, 'avec un lien Zoom'),
  ]));
  revalidatePath('/admin');
  return { ok: true };
}

// Bouton « Libérer » : supprime la réunion Zoom et rend le créneau libre
export async function libererCreneau({ creneauId }) {
  await verifierAdmin();
  const db = supabaseAdmin();
  const { data: c } = await db.from('creneaux').select('zoom_id').eq('id', creneauId).single();
  await Promise.allSettled([emailSeanceAnnulee(creneauId), emailAdminSeance(creneauId, 'annulé')]);
  try { await supprimerReunion(c?.zoom_id); } catch { /* la réunion sera à supprimer à la main dans Zoom */ }
  await db.from('creneaux').update({ statut: 'libre', enfant_id: null, contact: null, zoom_id: null, zoom_lien: null, rappel_24h: false, rappel_1h: false }).eq('id', creneauId);
  revalidatePath('/admin');
  return { ok: true };
}

export async function supprimerCreneau({ creneauId }) {
  await verifierAdmin();
  const { error } = await supabaseAdmin().from('creneaux').delete().eq('id', creneauId).eq('statut', 'libre');
  revalidatePath('/admin');
  return error ? { ok: false, erreur: error.message } : { ok: true };
}

// Ajout rapide d'un élève dont le parent n'a pas encore de compte
export async function ajouterEleve({ prenom, niveau }) {
  await verifierAdmin();
  if (!prenom?.trim()) return { ok: false, erreur: 'Le prénom est obligatoire.' };
  const { error } = await supabaseAdmin().from('enfants').insert({
    prenom: prenom.trim(), niveau: niveau?.trim() || null,
  });
  revalidatePath('/admin');
  return error ? { ok: false, erreur: error.message } : { ok: true };
}


// Vrai si [debut, debut + duree) ne chevauche aucun autre créneau (sauf celui qu'on déplace)
async function horaireLibre(db, debut, dureeMin, sauf) {
  const fin = new Date(debut.getTime() + dureeMin * 60_000);
  const { data } = await db.from('creneaux').select('id, debut, duree_min')
    .in('statut', ['libre', 'reserve'])
    .gte('debut', new Date(debut.getTime() - 4 * 3600_000).toISOString())
    .lt('debut', fin.toISOString());
  return !(data ?? []).some((c) => c.id !== sauf
    && new Date(c.debut).getTime() + c.duree_min * 60_000 > debut.getTime());
}

// Clic sur une heure vide : ouvre un cours de 45 min (libre ou réservé pour un élève)
// ou un appel découverte de 15 min
export async function creerCreneauA({ jour, heure, enfantId, type }) {
  const profil = await verifierAdmin();
  const db = supabaseAdmin();
  const t = type === 'decouverte' && !enfantId ? 'decouverte' : 'cours';
  const debut = localVersUtc(`${jour}T${heure}`, profil.fuseau);
  if (!(await horaireLibre(db, debut, DUREES[t]))) return { ok: false, erreur: 'Ce quart d\'heure chevauche un autre créneau.' };
  const { data, error } = await db.from('creneaux').insert({ debut: debut.toISOString(), duree_min: DUREES[t], type: t }).select('id').single();
  if (error) return { ok: false, erreur: error.message };
  if (enfantId) return placerEnfant({ creneauId: data.id, enfantId });
  revalidatePath('/admin');
  return { ok: true };
}

// Glisser un cours vers un autre quart d'heure (même jour ou autre jour)
export async function deplacerCreneau({ creneauId, jour, heure }) {
  const profil = await verifierAdmin();
  const db = supabaseAdmin();
  const { data: c } = await db.from('creneaux').select('*').eq('id', creneauId).single();
  if (!c) return { ok: false, erreur: 'Créneau introuvable.' };
  const debut = localVersUtc(`${jour}T${heure}`, profil.fuseau);
  if (!(await horaireLibre(db, debut, c.duree_min, c.id))) return { ok: false, erreur: 'Ce quart d\'heure chevauche un autre créneau.' };

  await db.from('creneaux').update({ debut: debut.toISOString(), rappel_24h: false, rappel_1h: false }).eq('id', c.id);
  let avertissement = '';
  if (c.zoom_id) {
    try { await deplacerReunion(c.zoom_id, { debut, dureeMin: c.duree_min, fuseau: profil.fuseau }); }
    catch (err) { avertissement = ` Attention : ${err.message}.`; }
  }
  if (c.statut === 'reserve') after(() => Promise.allSettled([emailSeanceDeplacee(c.id), emailAdminSeance(c.id, 'déplacé')]));
  revalidatePath('/admin');
  return { ok: true, avertissement };
}
