import 'server-only';

// Application Zoom « Server-to-Server OAuth » créée sur marketplace.zoom.us
// Autorisations nécessaires : meeting:write:meeting:admin, meeting:delete:meeting:admin (ou équivalent)
let jeton = null;

async function obtenirJeton() {
  if (jeton && jeton.expire > Date.now() + 60_000) return jeton.valeur;
  const basic = Buffer.from(`${process.env.ZOOM_CLIENT_ID}:${process.env.ZOOM_CLIENT_SECRET}`).toString('base64');
  const r = await fetch(
    `https://zoom.us/oauth/token?grant_type=account_credentials&account_id=${process.env.ZOOM_ACCOUNT_ID}`,
    { method: 'POST', headers: { Authorization: `Basic ${basic}` } }
  );
  if (!r.ok) throw new Error(`Zoom : connexion refusée (${r.status})`);
  const d = await r.json();
  jeton = { valeur: d.access_token, expire: Date.now() + d.expires_in * 1000 };
  return jeton.valeur;
}

export async function creerReunion({ sujet, debut, dureeMin, fuseau }) {
  const r = await fetch('https://api.zoom.us/v2/users/me/meetings', {
    method: 'POST',
    headers: { Authorization: `Bearer ${await obtenirJeton()}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      topic: sujet,
      type: 2,
      start_time: new Date(debut).toISOString(),
      duration: dureeMin,
      timezone: fuseau,
      settings: { waiting_room: true, join_before_host: false, auto_recording: 'none' },
    }),
  });
  if (!r.ok) throw new Error(`Zoom : création impossible (${r.status})`);
  const d = await r.json();
  return { id: String(d.id), lien: d.join_url };
}

export async function supprimerReunion(id) {
  if (!id) return;
  const r = await fetch(`https://api.zoom.us/v2/meetings/${id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${await obtenirJeton()}` },
  });
  if (!r.ok && r.status !== 404) throw new Error(`Zoom : suppression impossible (${r.status})`);
}

export async function deplacerReunion(id, { debut, dureeMin, fuseau }) {
  if (!id) return;
  const r = await fetch(`https://api.zoom.us/v2/meetings/${id}`, {
    method: 'PATCH',
    headers: { Authorization: `Bearer ${await obtenirJeton()}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ start_time: new Date(debut).toISOString(), duration: dureeMin, timezone: fuseau }),
  });
  if (!r.ok) throw new Error(`Zoom : déplacement impossible (${r.status})`);
}
