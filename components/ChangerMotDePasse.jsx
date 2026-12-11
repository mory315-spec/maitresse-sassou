'use client';

import { useState } from 'react';
import { supabaseNavigateur } from '@/lib/supabase/client';

export default function ChangerMotDePasse() {
  const [motDePasse, setMotDePasse] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [etat, setEtat] = useState('');

  async function enregistrer(e) {
    e.preventDefault();
    if (motDePasse.length < 8 || motDePasse !== confirmation) {
      setEtat('Utilise au moins 8 caractères et saisis deux fois le même mot de passe.');
      return;
    }
    setEtat('Enregistrement…');
    const { error } = await supabaseNavigateur().auth.updateUser({ password: motDePasse });
    setEtat(error ? "Le mot de passe n'a pas pu être enregistré." : 'Mot de passe enregistré. Tu peux l’utiliser dès la prochaine connexion.');
    if (!error) { setMotDePasse(''); setConfirmation(''); }
  }

  return (
    <form onSubmit={enregistrer} className="formulaire">
      <h3>Mot de passe de mon compte</h3>
      <label htmlFor="nouveau-mot-de-passe">Nouveau mot de passe</label>
      <input id="nouveau-mot-de-passe" type="password" minLength={8} required autoComplete="new-password" value={motDePasse} onChange={(e) => setMotDePasse(e.target.value)} />
      <label htmlFor="confirmation-mot-de-passe">Confirmer le mot de passe</label>
      <input id="confirmation-mot-de-passe" type="password" minLength={8} required autoComplete="new-password" value={confirmation} onChange={(e) => setConfirmation(e.target.value)} />
      <button className="bouton bouton-contour">Enregistrer le mot de passe</button>
      {etat && <p role="status" className="petit">{etat}</p>}
    </form>
  );
}
