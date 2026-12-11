import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { emailRappel } from '@/lib/email';

// Appelée toutes les heures par le cron (vercel.json). Protégée par CRON_SECRET.
export async function GET(request) {
  if (request.headers.get('authorization') !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ erreur: 'non autorisé' }, { status: 401 });
  }
  const db = supabaseAdmin();
  const maintenant = Date.now();
  const h = 3600_000;
  let envoyes = 0;

  for (const [colonne, de, a, delai] of [
    ['rappel_24h', 23 * h, 25 * h, 'demain'],
    ['rappel_1h', 0, 2 * h, 'bientôt'],
  ]) {
    const { data } = await db.from('creneaux').select('id')
      .eq('statut', 'reserve').eq(colonne, false)
      .gte('debut', new Date(maintenant + de).toISOString())
      .lt('debut', new Date(maintenant + a).toISOString());
    for (const c of data ?? []) {
      const r = await emailRappel(c.id, delai);
      if (r?.ok) { await db.from('creneaux').update({ [colonne]: true }).eq('id', c.id); envoyes++; }
    }
  }
  return NextResponse.json({ envoyes });
}
