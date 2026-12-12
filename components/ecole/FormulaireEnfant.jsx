import { ajouterEnfant, modifierEnfant } from '@/app/ecole/actions';
import { AVATARS, NOMS_AVATARS } from '@/lib/ecole-commun';
import { NIVEAUX } from '@/lib/niveaux';

// Création ou modification d'un profil enfant
export default function FormulaireEnfant({ enfant, suite, retour }) {
  return (
    <form action={enfant ? modifierEnfant : ajouterEnfant} className="e-formulaire">
      {enfant && <input type="hidden" name="enfant" value={enfant.id} />}
      {suite && <input type="hidden" name="suite" value={suite} />}
      {retour && <input type="hidden" name="retour" value={retour} />}
      <label className="e-champ">Prénom<input name="prenom" required maxLength={40} defaultValue={enfant?.prenom ?? ''} autoComplete="off" /></label>
      <label className="e-champ">Classe
        <select name="niveau" required defaultValue={NIVEAUX.some((n) => n.code === enfant?.niveau) ? enfant.niveau : ''}>
          <option value="" disabled>Choisir la classe</option>
          {NIVEAUX.map((n) => <option key={n.code} value={n.code}>{n.code} ({n.age})</option>)}
        </select>
      </label>
      <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
        <legend className="e-champ" style={{ marginBottom: 10 }}>Ma mascotte</legend>
        <div className="e-avatars-choix">
          {AVATARS.map((a) => (
            <label key={a}>
              <input type="radio" name="avatar" value={a} defaultChecked={(enfant?.avatar ?? 'renard') === a} />
              <img src={`/ecole/avatar-${a}.jpg`} alt="" width="84" height="84" className="ecole-avatar" />
              {NOMS_AVATARS[a]}
            </label>
          ))}
        </div>
      </fieldset>
      {enfant && (
        <label className="e-champ">Objectif de la semaine (nombre de leçons)
          <input type="number" name="objectif" min="1" max="20" defaultValue={enfant.objectif_semaine ?? 5} />
        </label>
      )}
      <button className="e-bouton">{enfant ? 'Enregistrer' : 'Créer le profil'}</button>
    </form>
  );
}
