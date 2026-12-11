import { NextResponse } from 'next/server';
import { supabaseServeur } from '@/lib/supabase/server';

// Le lien magique reçu par e-mail arrive ici
export async function GET(request) {
  const url = new URL(request.url);
  const code = url.searchParams.get('code');
  const suite = url.searchParams.get('suite') || '/espace';
  if (code) {
    const supabase = await supabaseServeur();
    await supabase.auth.exchangeCodeForSession(code);
  }
  return NextResponse.redirect(new URL(suite.startsWith('/') && !suite.startsWith('//') ? suite : '/espace', url.origin));
}
