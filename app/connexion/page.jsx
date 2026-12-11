'use client';
import { useState } from 'react';
import { supabaseNavigateur } from '@/lib/supabase/client';

export default function Connexion() {
  const [email, setEmail] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [etat, setEtat] = useState('');

  async function envoyer(e) {
    e.preventDefault();
    setEtat('envoi');
    const { error } = await supabaseNavigateur().auth.signInWithPassword({ email, password: motDePasse });
    if (error) return setEtat('erreur');
    const suite = new URLSearchParams(window.location.search).get('suite') || '/espace';
    window.location.assign(suite.startsWith('/') && !suite.startsWith('//') ? suite : '/espace');
  }

  return (
    <main className="conteneur etroit">
      <h1>Mon <strong>espace</strong></h1>
      <form onSubmit={envoyer} className="formulaire">
        <label htmlFor="email">Ton adresse e-mail</label>
        <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="username" />
        <label htmlFor="mot-de-passe">Mot de passe</label>
        <input id="mot-de-passe" type="password" required value={motDePasse} onChange={(e) => setMotDePasse(e.target.value)} autoComplete="current-password" />
        <button className="bouton" disabled={etat === 'envoi'}>{etat === 'envoi' ? 'Connexion…' : 'Se connecter'}</button>
        {etat === 'erreur' && <p role="alert">Identifiants incorrects. Vérifie ton e-mail et ton mot de passe.</p>}
      </form>
    </main>
  );
}
