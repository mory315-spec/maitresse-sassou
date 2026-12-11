// Transforme un lien Vimeo ou Bunny Stream en adresse de lecteur intégrable. Tout autre site est refusé.
export function lecteurVideo(url) {
  if (!url) return null;
  let u;
  try { u = new URL(url); } catch { return null; }
  if (u.protocol !== 'https:') return null;
  const vimeo = (u.hostname === 'vimeo.com' || u.hostname.endsWith('.vimeo.com')) && u.pathname.match(/(\d{6,})(?:\/([a-z0-9]+))?/i);
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}${vimeo[2] ? `?h=${vimeo[2]}` : ''}`;
  if (u.hostname === 'iframe.mediadelivery.net' || u.hostname === 'player.mediadelivery.net') {
    return `https://iframe.mediadelivery.net${u.pathname.replace('/play/', '/embed/')}`;
  }
  return null;
}
