import { NextResponse } from 'next/server';
import { utilisateurConnecte } from '@/lib/supabase/server';
import { supabaseAdmin } from '@/lib/supabase/admin';

async function admin() {
  const moi = await utilisateurConnecte();
  return moi?.profil?.role === 'admin' ? moi.user : null;
}

export async function GET() {
  if (!(await admin())) return NextResponse.json({ erreur: 'Accès réservé' }, { status: 403 });
  if (!process.env.VAPID_PUBLIC_KEY) return NextResponse.json({ erreur: 'Notifications non configurées' }, { status: 503 });
  return NextResponse.json({ clePublique: process.env.VAPID_PUBLIC_KEY });
}

export async function POST(request) {
  const user = await admin();
  if (!user) return NextResponse.json({ erreur: 'Accès réservé' }, { status: 403 });
  let abonnement;
  try { abonnement = await request.json(); } catch { return NextResponse.json({ erreur: 'Données invalides' }, { status: 400 }); }
  const endpoint = String(abonnement?.endpoint || '');
  const p256dh = String(abonnement?.keys?.p256dh || '');
  const auth = String(abonnement?.keys?.auth || '');
  if (!endpoint.startsWith('https://') || endpoint.length > 2048 || !p256dh || !auth) {
    return NextResponse.json({ erreur: 'Abonnement invalide' }, { status: 400 });
  }
  const { error } = await supabaseAdmin().from('push_abonnements').upsert({
    utilisateur_id: user.id, endpoint, cle_p256dh: p256dh, cle_auth: auth,
  }, { onConflict: 'endpoint' });
  return error ? NextResponse.json({ erreur: 'Enregistrement impossible' }, { status: 500 }) : NextResponse.json({ ok: true });
}
