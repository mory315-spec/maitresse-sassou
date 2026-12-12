import { supabaseAdmin } from '@/lib/supabase/admin';

// Enregistre une page vue (anonyme : identifiant aléatoire du navigateur, aucune adresse IP)
export async function POST(req) {
  try {
    const ua = req.headers.get('user-agent') || '';
    if (/bot|crawl|spider|preview|headless/i.test(ua)) return new Response(null, { status: 204 });
    const { v, p } = await req.json();
    if (typeof v !== 'string' || !/^[a-z0-9-]{8,40}$/i.test(v) || typeof p !== 'string' || !p.startsWith('/') || p.startsWith('/admin')) {
      return new Response(null, { status: 204 });
    }
    await supabaseAdmin().from('visites').insert({ visiteur: v, chemin: p.slice(0, 200) });
  } catch {}
  return new Response(null, { status: 204 });
}
