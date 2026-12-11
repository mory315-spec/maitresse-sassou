// Point d'entrée Cloudflare : le site Next.js (généré par OpenNext) + la tâche planifiée des rappels.
// @ts-ignore — .open-next/worker.js est créé au moment du build
import site from './.open-next/worker.js';

export default {
  fetch: site.fetch,
  async scheduled(_evenement, env, ctx) {
    const url = `${env.NEXT_PUBLIC_SITE_URL || 'https://maitresse-sassou.com'}/api/rappels`;
    const requete = new Request(url, { headers: { authorization: `Bearer ${env.CRON_SECRET}` } });
    ctx.waitUntil(site.fetch(requete, env, ctx));
  },
};
