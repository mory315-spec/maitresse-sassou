import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { emailRappel } from '@/lib/email';
import { notifierAdmin } from '@/lib/push';

// Appelée toutes les 5 minutes par le cron. Protégée par CRON_SECRET.
export async function GET(request) {
  if (request.headers.get('authorization') !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ erreur: 'non autorisé' }, { status: 401 });
  }
  const db = supabaseAdmin();
  const maintenant = Date.now();
  const minute = 60_000;
  const h = 60 * minute;
  let envoyes = 0;
  let pushEnvoyes = 0;

  for (const [colonne, de, a, delai] of [
    ['rappel_24h', 24 * h - 10 * minute, 24 * h + 10 * minute, 'demain'],
    ['rappel_1h', 50 * minute, 70 * minute, 'dans une heure'],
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

  for (const [type, de, a, libelle] of [
    ['1h', 50 * minute, 70 * minute, 'dans une heure'],
    ['10min', 5 * minute, 15 * minute, 'dans 10 minutes'],
  ]) {
    const { data: creneaux } = await db.from('creneaux')
      .select('id, debut, type, contact, enfants(prenom)')
      .eq('statut', 'reserve')
      .gte('debut', new Date(maintenant + de).toISOString())
      .lt('debut', new Date(maintenant + a).toISOString());
    for (const c of creneaux ?? []) {
      const { data: evenement, error } = await db.from('push_evenements')
        .insert({ creneau_id: c.id, type, debut: c.debut }).select('id').maybeSingle();
      if (error || !evenement) continue;
      const prenom = c.type === 'decouverte' ? c.contact?.prenom || 'Parent' : c.enfants?.prenom || 'Élève';
      const r = await notifierAdmin({
        title: `${c.type === 'decouverte' ? 'Appel' : 'Cours'} ${libelle}`,
        body: `${prenom} · ouvre le planning pour rejoindre la séance.`,
        tag: `rappel-${type}-${c.id}-${c.debut}`,
        url: '/admin',
      });
      if (r.ok) pushEnvoyes++;
      else await db.from('push_evenements').delete().eq('id', evenement.id);
    }
  }
  return NextResponse.json({ envoyes, pushEnvoyes });
}
