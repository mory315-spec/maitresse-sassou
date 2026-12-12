import Link from 'next/link';
import { parentConnecte } from '@/lib/ecole';
import { choisirEnfant } from '@/app/ecole/actions';
import { Avatar } from '@/components/ecole/Coque';
import Icone from '@/components/ecole/Icone';
import FormulaireEnfant from '@/components/ecole/FormulaireEnfant';

export const metadata = { title: "Qui apprend aujourd'hui ?" };

export default async function Choisir() {
  const parent = await parentConnecte();
  if (!parent.enfants.length) {
    return (
      <div className="e-formulaire" style={{ margin: '0 auto' }}>
        <div className="e-entete-page"><h1>Bienvenue sur SassouSchool</h1><p>Crée le profil de ton enfant pour commencer.</p></div>
        <div className="e-carte"><FormulaireEnfant /></div>
      </div>
    );
  }
  return (
    <div>
      <div className="e-entete-page"><h1>Qui apprend aujourd'hui ?</h1><p>Choisis ton profil pour continuer.</p></div>
      <div className="e-enfants-choix" style={{ marginTop: 26 }}>
        {parent.enfants.map((e) => (
          <form key={e.id} action={choisirEnfant}>
            <input type="hidden" name="enfant" value={e.id} />
            <button className="e-carte e-enfant-carte">
              <Avatar avatar={e.avatar} taille={110} />
              <strong>{e.prenom}</strong>
              <span>{e.niveau ?? 'Classe à choisir'}</span>
            </button>
          </form>
        ))}
        <Link href="/ecole/parent/ajouter" className="e-carte e-enfant-carte" style={{ justifyContent: 'center' }}>
          <span className="e-action-icone" style={{ background: '#DCEDE5', color: '#2F6E5F' }}><Icone nom="ajoutProfil" taille={34} /></span>
          <strong>Ajouter un enfant</strong>
        </Link>
      </div>
    </div>
  );
}
