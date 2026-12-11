import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

export async function supabaseServeur() {
  const store = await cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
      cookies: {
        getAll: () => store.getAll(),
        setAll: (liste) => {
          try { liste.forEach(({ name, value, options }) => store.set(name, value, options)); }
          catch { /* appelé depuis un composant serveur : sans effet, c'est normal */ }
        },
      },
    }
  );
}

// Renvoie { user, profil } ou null si personne n'est connecté
export async function utilisateurConnecte() {
  const supabase = await supabaseServeur();
  const { data } = await supabase.auth.getClaims();
  const claims = data?.claims;
  if (!claims?.sub) return null;
  const { data: profil } = await supabase.from('profils').select('*').eq('id', claims.sub).single();
  return { user: { id: claims.sub }, profil };
}
