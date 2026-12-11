// Fonction planifiée Netlify : déclenche l'envoi des rappels de séance toutes les heures.
export default async () => {
  const site = process.env.URL || process.env.NEXT_PUBLIC_SITE_URL;
  await fetch(`${site}/api/rappels`, { headers: { Authorization: `Bearer ${process.env.CRON_SECRET}` } });
};
export const config = { schedule: '@hourly' };
