// Outils de dates avec fuseau horaire, sans dépendance

// Décalage (ms) du fuseau à un instant donné
function decalage(date, fuseau) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', { timeZone: fuseau, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' })
      .formatToParts(date).map((x) => [x.type, x.value])
  );
  return Date.UTC(+p.year, p.month - 1, +p.day, +p.hour, +p.minute, +p.second) - date.getTime();
}

// "2026-12-14T09:00" (heure locale du fuseau) -> Date UTC
export function localVersUtc(texte, fuseau) {
  const [j, h] = texte.split('T');
  const [a, m, d] = j.split('-').map(Number);
  const [hh, mm] = h.split(':').map(Number);
  const brut = Date.UTC(a, m - 1, d, hh, mm);
  return new Date(brut - decalage(new Date(brut), fuseau));
}

// Date -> "2026-12-14" dans le fuseau
export function jourLocal(date, fuseau) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: fuseau }).format(date);
}

export function heureLocale(date, fuseau) {
  return new Intl.DateTimeFormat('fr-FR', { timeZone: fuseau, hour: '2-digit', minute: '2-digit' }).format(date);
}

// Lundi de la semaine qui contient "AAAA-MM-JJ"
export function lundiDe(jour) {
  const d = new Date(`${jour}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7));
  return d.toISOString().slice(0, 10);
}

export function ajouterJours(jour, n) {
  const d = new Date(`${jour}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

export function libelleJour(jour) {
  return new Intl.DateTimeFormat('fr-FR', { timeZone: 'UTC', weekday: 'short', day: 'numeric', month: 'short' }).format(new Date(`${jour}T12:00:00Z`));
}
