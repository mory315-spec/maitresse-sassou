'use server';

import { redirect } from 'next/navigation';
import { supabaseAdmin } from '@/lib/supabase/admin';

const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export async function envoyerMessage(f) {
  if (f.get('site_web')) redirect('/contact?envoye=1'); // piège à robots
  const v = Object.fromEntries(['nom', 'email', 'pays', 'sujet', 'message'].map((k) => [k, String(f.get(k) ?? '').trim().slice(0, 3000)]));
  if (!v.nom || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.email) || !v.message) redirect('/contact?erreur=1');

  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.EMAIL_EXPEDITEUR,
      to: [process.env.CONTACT_EMAIL],
      reply_to: v.email,
      subject: `Message du site : ${v.sujet || v.nom}`,
      html: `<p><strong>${esc(v.nom)}</strong> (${esc(v.email)})${v.pays ? ` · ${esc(v.pays)}` : ''}</p>
             ${v.sujet ? `<p>Sujet : ${esc(v.sujet)}</p>` : ''}
             <p style="white-space:pre-line">${esc(v.message)}</p>`,
    }),
  }).catch(() => null);
  // Chaque demande est aussi gardée dans la base : rien n'est perdu si l'e-mail ne part pas
  const { error } = await supabaseAdmin().from('messages_contact').insert({ ...v, email_envoye: !!r?.ok });
  redirect(r?.ok || !error ? '/contact?envoye=1' : '/contact?erreur=2');
}
