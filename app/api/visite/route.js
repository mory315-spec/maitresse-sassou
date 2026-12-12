import { supabaseAdmin } from '@/lib/supabase/admin';
import { getCloudflareContext } from '@opennextjs/cloudflare';

// Enregistre une page vue (anonyme : identifiant aléatoire du navigateur, aucune adresse IP)
export async function POST(req) {
  try {
    const ua = req.headers.get('user-agent') || '';
    if (/bot|crawl|spider|preview|headless/i.test(ua)) return new Response(null, { status: 204 });
    const { v, p } = await req.json();
    if (typeof v !== 'string' || !/^[a-z0-9-]{8,40}$/i.test(v) || typeof p !== 'string' || !p.startsWith('/') || p.startsWith('/admin')) {
      return new Response(null, { status: 204 });
    }
    let cf = {};
    try { cf = getCloudflareContext().cf || {}; } catch {}
    const ville = typeof cf.city === 'string' ? cf.city.slice(0, 80) : null;
    const pays = (typeof cf.country === 'string' ? cf.country : req.headers.get('cf-ipcountry')) || null;
    await supabaseAdmin().from('visites').insert({ visiteur: v, chemin: p.slice(0, 200), ville, pays: pays ? pays.slice(0, 2) : null });
  } catch {}
  return new Response(null, { status: 204 });
}
