import 'server-only';
import { supabaseAdmin } from '@/lib/supabase/admin';

const SITE = process.env.NEXT_PUBLIC_SITE_URL || 'https://maitresse-sassou.com';

function echapper(t) {
  return String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

async function envoyer({ a, sujet, html }) {
  if (!process.env.RESEND_API_KEY || !a) return { ok: false };
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: process.env.EMAIL_EXPEDITEUR, to: [a], subject: sujet, html }),
  });
  return { ok: r.ok };
}

function gabarit(titre, corps, bouton) {
  return `<div style="font-family:Arial,sans-serif;background:#FFF8EE;padding:32px;color:#4A5368">
  <div style="max-width:520px;margin:0 auto;background:#ffffff;border-radius:20px;padding:32px">
    <p style="margin:0 0 16px;font-weight:bold;color:#2F7D6D">Maîtresse Sassou</p>
    <h1 style="margin:0 0 16px;font-size:22px;color:#2B3A55">${titre}</h1>
    ${corps}
    ${bouton ? `<p style="margin:24px 0 0"><a href="${bouton.lien}" style="background:#2F7D6D;color:#ffffff;padding:14px 24px;border-radius:999px;text-decoration:none;font-weight:bold">${bouton.texte}</a></p>` : ''}
  </div></div>`;
}

// Retrouve l'e-mail du parent, son fuseau et le prénom de l'enfant pour un créneau
async function contexte(creneauId) {
  const db = supabaseAdmin();
  const { data: c } = await db.from('creneaux')
    .select('debut, duree_min, zoom_lien, type, contact, enfants(prenom, email_parent, profils(email, fuseau))')
    .eq('id', creneauId).single();
  if (c?.type === 'decouverte' && c.contact?.email) {
    const fuseau = c.contact.fuseau || 'Asia/Dubai';
    return { c, appel: true, email: c.contact.email, prenom: echapper(c.contact.prenom), quand: dateLisible(c.debut, fuseau) };
  }
  if (!c?.enfants) return null;
  const parent = c.enfants.profils;
  const fuseau = parent?.fuseau || 'Asia/Dubai';
  return { c, email: parent?.email || c.enfants.email_parent, prenom: echapper(c.enfants.prenom), quand: dateLisible(c.debut, fuseau) };
}

function dateLisible(debut, fuseau) {
  let quand;
  try {
    quand = new Intl.DateTimeFormat('fr-FR', { timeZone: fuseau, weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }).format(new Date(debut));
  } catch { fuseau = 'Asia/Dubai'; return dateLisible(debut, fuseau); }
  return `${quand} (heure de ${fuseau.split('/').pop().replace(/_/g, ' ')})`;
}

// Appel découverte : confirmation au parent + prévenir Maîtresse Sassou
export async function emailAppelReserve(creneauId) {
  const x = await contexte(creneauId);
  if (!x?.appel) return;
  const k = x.c.contact;
  await envoyer({
    a: x.email,
    sujet: 'Ton appel découverte avec Maîtresse Sassou est confirmé',
    html: gabarit(`Merci ${x.prenom}, ton appel est réservé`,
      `<p>Rendez-vous le <strong>${x.quand}</strong>, pour un appel gratuit de ${x.c.duree_min} minutes sur Zoom.</p>
       <p>Nous parlerons de ${echapper(k.enfant) || 'ton enfant'} et de ses besoins. Aucun engagement.</p>`,
      x.c.zoom_lien ? { lien: x.c.zoom_lien, texte: 'Rejoindre l\'appel' } : null),
  });
  await envoyer({
    a: process.env.CONTACT_EMAIL,
    sujet: `Nouvel appel découverte : ${k.prenom}`,
    html: gabarit('Nouvel appel découverte réservé',
      `<p><strong>${x.quand}</strong></p>
       <p>Parent : ${echapper(k.prenom)} · ${echapper(k.email)} · ${echapper(k.telephone)}</p>
       <p>Enfant : ${echapper(k.enfant)} · ${echapper(k.niveau)}</p>
       <p>Message : ${echapper(k.message) || '—'}</p>`,
      x.c.zoom_lien ? { lien: x.c.zoom_lien, texte: 'Ouvrir Zoom' } : { lien: `${SITE}/admin`, texte: 'Voir le planning' }),
  });
}

export async function emailSeanceReservee(creneauId) {
  const x = await contexte(creneauId);
  if (!x) return;
  return envoyer({
    a: x.email,
    sujet: `Séance de ${x.prenom} confirmée`,
    html: gabarit(`La séance de ${x.prenom} est confirmée`,
      `<p>Rendez-vous le <strong>${x.quand}</strong>, pour ${x.c.duree_min} minutes, sur Zoom.</p>
       <p>Le lien est aussi dans ton espace SassouSchool.</p>`,
      x.c.zoom_lien ? { lien: x.c.zoom_lien, texte: 'Rejoindre la séance' } : { lien: `${SITE}/espace`, texte: 'Mon espace' }),
  });
}

export async function emailAdminSeance(creneauId, evenement = 'réservée') {
  const { data: c } = await supabaseAdmin().from('creneaux')
    .select('debut, duree_min, zoom_lien, type, contact, enfants(prenom)')
    .eq('id', creneauId).maybeSingle();
  if (!c) return { ok: false };
  const prenom = echapper(c.type === 'decouverte' ? c.contact?.prenom || 'Parent' : c.enfants?.prenom || 'Élève');
  const nature = c.type === 'decouverte' ? 'Appel découverte' : 'Cours';
  return envoyer({
    a: process.env.CONTACT_EMAIL,
    sujet: `${nature} ${evenement} · ${prenom}`,
    html: gabarit(`${nature} ${evenement}`, `<p><strong>${prenom}</strong> · ${dateLisible(c.debut, 'Asia/Dubai')} · ${c.duree_min} min</p>
      <p>${c.zoom_lien ? `Lien Zoom : <a href="${echapper(c.zoom_lien)}">${echapper(c.zoom_lien)}</a>` : 'Lien Zoom à ajouter dans le planning.'}</p>`,
      { lien: `${SITE}/admin`, texte: 'Ouvrir le planning' }),
  });
}

export async function emailRappel(creneauId, delai) {
  const x = await contexte(creneauId);
  if (!x) return { ok: false };
  return envoyer({
    a: x.email,
    sujet: x.appel ? `Rappel : ton appel découverte ${delai}` : `Rappel : séance de ${x.prenom} ${delai}`,
    html: gabarit(x.appel ? `Ton appel découverte commence ${delai}` : `La séance de ${x.prenom} commence ${delai}`,
      `<p>Rendez-vous le <strong>${x.quand}</strong>. Pense à vérifier le micro et la caméra quelques minutes avant.</p>`,
      { lien: x.c.zoom_lien || `${SITE}/espace`, texte: 'Rejoindre la séance' }),
  });
}

// À appeler AVANT de libérer le créneau (après, l'enfant n'y est plus rattaché)
export async function emailSeanceAnnulee(creneauId) {
  const x = await contexte(creneauId);
  if (!x) return;
  return envoyer({
    a: x.email,
    sujet: x.appel ? 'Ton appel découverte est annulé' : `Séance de ${x.prenom} annulée`,
    html: gabarit(x.appel ? 'Ton appel découverte est annulé' : `La séance de ${x.prenom} est annulée`,
      `<p>Le rendez-vous prévu le <strong>${x.quand}</strong> n'aura pas lieu. Tu peux choisir un autre créneau.</p>`,
      { lien: x.appel ? `${SITE}/appel-decouverte` : `${SITE}/espace`, texte: 'Choisir un autre créneau' }),
  });
}

export async function emailSeanceDeplacee(creneauId) {
  const x = await contexte(creneauId);
  if (!x) return;
  return envoyer({
    a: x.email,
    sujet: x.appel ? 'Nouvel horaire pour ton appel découverte' : `Nouvel horaire pour la séance de ${x.prenom}`,
    html: gabarit(x.appel ? 'Ton appel découverte change d\'horaire' : `La séance de ${x.prenom} change d'horaire`,
      `<p>Elle aura lieu le <strong>${x.quand}</strong>, pour ${x.c.duree_min} minutes. Le lien Zoom reste le même.</p>`,
      { lien: x.c.zoom_lien || `${SITE}/espace`, texte: 'Rejoindre la séance' }),
  });
}
