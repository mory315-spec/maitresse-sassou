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

  async function premiereConnexion() {
    if (!email.trim()) return setEtat('email-manquant');
    setEtat('envoi-lien');
    const suite = new URLSearchParams(window.location.search).get('suite') || '/espace';
    const destination = suite.startsWith('/') && !suite.startsWith('//') ? suite : '/espace';
    const emailRedirectTo = `${window.location.origin}/auth/callback?suite=${encodeURIComponent(destination)}`;
    const { error } = await supabaseNavigateur().auth.signInWithOtp({
      email,
      options: { emailRedirectTo, shouldCreateUser: false },
    });
    setEtat(error ? 'erreur-lien' : 'lien-envoye');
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
      <p className="petit">Pas encore de compte ? <a href="/inscription">Créer un compte parent</a></p>
      <div className="connexion-premiere-fois">
        <p className="petit">Compte déjà créé mais pas encore de mot de passe ? Utilise une seule fois ton ancien lien de connexion, puis définis ton mot de passe dans « Mon espace ».</p>
        <button type="button" className="lien" onClick={premiereConnexion} disabled={etat === 'envoi-lien'}>Recevoir mon lien de première connexion</button>
        {etat === 'email-manquant' && <p role="alert">Indique d’abord ton adresse e-mail ci-dessus.</p>}
        {etat === 'erreur-lien' && <p role="alert">Le lien n’a pas pu être envoyé. Vérifie ton adresse e-mail.</p>}
        {etat === 'lien-envoye' && <p role="status">Si ce compte existe, un lien vient d’être envoyé. Après connexion, crée ton mot de passe dans « Mon espace ».</p>}
      </div>
    </main>
  );
}
