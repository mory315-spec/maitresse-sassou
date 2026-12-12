'use client';
import { useState } from 'react';
import Link from 'next/link';
import { supabaseNavigateur } from '@/lib/supabase/client';

export default function Inscription() {
  const [v, setV] = useState({ prenom: '', email: '', motDePasse: '' });
  const [etat, setEtat] = useState('');
  const [message, setMessage] = useState('');

  async function envoyer(e) {
    e.preventDefault();
    if (v.motDePasse.length < 8) { setEtat('erreur'); setMessage('Le mot de passe doit contenir au moins 8 caractères.'); return; }
    setEtat('envoi');
    const { data, error } = await supabaseNavigateur().auth.signUp({
      email: v.email.trim(),
      password: v.motDePasse,
      options: { data: { prenom: v.prenom.trim() }, emailRedirectTo: `${window.location.origin}/auth/callback?suite=/ecole` },
    });
    if (error) { setEtat('erreur'); setMessage(error.message.includes('registered') ? 'Un compte existe déjà avec cette adresse. Connecte-toi.' : "L'inscription n'a pas pu aboutir. Réessaie dans quelques minutes."); return; }
    if (data.session) { window.location.assign('/ecole'); return; }
    setEtat('verifier');
  }

  return (
    <main className="conteneur etroit">
      <h1>Créer mon <strong>compte parent</strong></h1>
      <p>Le compte parent donne accès à SassouSchool pour tous vos enfants : chacun a son profil, sa classe et sa progression.</p>
      {etat === 'verifier' ? (
        <p className="encart" role="status">C'est presque fini ! Un e-mail vient d'être envoyé à <strong>{v.email}</strong>. Cliquez sur le lien qu'il contient pour activer votre compte.</p>
      ) : (
        <form onSubmit={envoyer} className="formulaire">
          <label htmlFor="prenom">Votre prénom</label>
          <input id="prenom" required value={v.prenom} onChange={(e) => setV({ ...v, prenom: e.target.value })} autoComplete="given-name" />
          <label htmlFor="email">Votre adresse e-mail</label>
          <input id="email" type="email" required value={v.email} onChange={(e) => setV({ ...v, email: e.target.value })} autoComplete="email" />
          <label htmlFor="mdp">Mot de passe (8 caractères minimum)</label>
          <input id="mdp" type="password" required minLength={8} value={v.motDePasse} onChange={(e) => setV({ ...v, motDePasse: e.target.value })} autoComplete="new-password" />
          <button className="bouton" disabled={etat === 'envoi'}>{etat === 'envoi' ? 'Création…' : 'Créer mon compte'}</button>
          {etat === 'erreur' && <p role="alert">{message}</p>}
        </form>
      )}
      <p className="petit">Déjà un compte ? <Link href="/connexion?suite=/ecole">Se connecter</Link></p>
    </main>
  );
}
