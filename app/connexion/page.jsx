'use client';
import { useState } from 'react';
import { supabaseNavigateur } from '@/lib/supabase/client';

export default function Connexion() {
  const [email, setEmail] = useState('');
  const [etat, setEtat] = useState('');

  async function envoyer(e) {
    e.preventDefault();
    setEtat('envoi');
    const { error } = await supabaseNavigateur().auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback?suite=${encodeURIComponent(new URLSearchParams(window.location.search).get('suite') || '/espace')}` },
    });
    setEtat(error ? 'erreur' : 'ok');
  }

  return (
    <main className="conteneur etroit">
      <h1>Mon <strong>espace</strong></h1>
      {etat === 'ok' ? (
        <p className="encart">Un lien de connexion vient d'être envoyé à <strong>{email}</strong>. Ouvre ta boîte mail et clique sur le lien.</p>
      ) : (
        <form onSubmit={envoyer} className="formulaire">
          <label htmlFor="email">Ton adresse e-mail</label>
          <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
          <button className="bouton" disabled={etat === 'envoi'}>Recevoir mon lien de connexion</button>
          {etat === 'erreur' && <p role="alert">L'envoi n'a pas fonctionné. Vérifie l'adresse et réessaie.</p>}
          <p className="petit">Pas de mot de passe : tu reçois un lien par e-mail à chaque connexion.</p>
        </form>
      )}
    </main>
  );
}
