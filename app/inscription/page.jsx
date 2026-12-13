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
    <main className="r-section inscription2">
      <div className="r-conteneur inscription2-grille">
        <div>
          <p className="r-surtitre">Mon espace</p>
          <h1 className="inscription2-titre">Un seul compte pour toute la famille</h1>
          <p className="r-texte">Chaque enfant retrouve sa classe, ses leçons et sa progression.</p>
          <div className="r-appareil inscription2-exemple" aria-label="Exemple de profils">
            <div className="inscription2-profils">
              <p className="inscription2-profils-titre">Mes enfants</p>
              <p className="inscription2-profils-sous">Exemple de profils</p>
              {[['Lina · CE2', 32, 139, 'var(--menthe)'], ['Adam · CM1', 21, 40, 'var(--corail)']].map(([nom, a, b, c]) => (
                <div key={nom} className="inscription2-profil">
                  <div><strong>{nom}</strong><span>{a} / {b} leçons</span></div>
                  <span className="inscription2-barre"><span style={{ width: `${(a / b) * 100}%`, background: c }} /></span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="r-carte r-carte-bandeau inscription2-carte" style={{ '--bandeau': 'var(--vert)' }}>
          <h2 className="r-titre r-gauche">Créer mon <strong>compte parent</strong></h2>
          {etat === 'verifier' ? (
            <p className="encart" role="status">C’est presque fini ! Un e-mail vient d’être envoyé à <strong>{v.email}</strong>. Clique sur le lien qu’il contient pour activer ton compte.</p>
          ) : (
            <form onSubmit={envoyer} className="inscription2-form">
              <label htmlFor="prenom">Ton prénom</label>
              <input id="prenom" required value={v.prenom} onChange={(e) => setV({ ...v, prenom: e.target.value })} autoComplete="given-name" />
              <label htmlFor="email">Ton adresse e-mail</label>
              <input id="email" type="email" required value={v.email} onChange={(e) => setV({ ...v, email: e.target.value })} autoComplete="email" />
              <label htmlFor="mdp">Ton mot de passe</label>
              <input id="mdp" type="password" required minLength={8} placeholder="8 caractères minimum" value={v.motDePasse} onChange={(e) => setV({ ...v, motDePasse: e.target.value })} autoComplete="new-password" />
              <Link href="/confidentialite" className="inscription2-petit">Consulter la politique de confidentialité</Link>
              <button className="r-bouton" disabled={etat === 'envoi'}>{etat === 'envoi' ? 'Création…' : 'Créer mon compte'}</button>
              {etat === 'erreur' && <p role="alert" className="inscription2-erreur">{message}</p>}
            </form>
          )}
          <p className="inscription2-connexion">Déjà un compte ? <Link href="/connexion?suite=/ecole">Se connecter</Link></p>
        </div>
      </div>
    </main>
  );
}
