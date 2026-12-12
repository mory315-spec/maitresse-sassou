import Link from 'next/link';
import { parentConnecte } from '@/lib/ecole';
import Icone from '@/components/ecole/Icone';
import ChangerMotDePasse from '@/components/ChangerMotDePasse';
import { deconnexion } from '@/app/espace/actions';

export const metadata = { title: 'Paramètres' };

export default async function Parametres() {
  const parent = await parentConnecte();
  return (
    <div style={{ maxWidth: 820 }}>
      <div className="e-entete-page"><h1>Paramètres</h1><p>Compte parent : {parent.profil?.email}</p></div>
      <div className="e-liste" style={{ marginTop: 22 }}>
        <Link href="/ecole/parent" className="e-carte e-action"><span className="e-action-icone" style={{ background: '#DCEDE5', color: '#2F6E5F' }}><Icone nom="parents" taille={30} /></span><span>Profils des enfants et objectifs</span><Icone nom="chevron" className="e-chevron" /></Link>
        <Link href="/espace" className="e-carte e-action"><span className="e-action-icone" style={{ background: '#FBEFD2', color: '#1F2A4D' }}><Icone nom="reglages" taille={30} /></span><span>Mes informations et fuseau horaire</span><Icone nom="chevron" className="e-chevron" /></Link>
      </div>
      <h2 className="e-titre-section">Mot de passe</h2>
      <div className="e-carte"><ChangerMotDePasse /></div>
      <form action={deconnexion} style={{ marginTop: 22 }}><input type="hidden" name="vers" value="ecole" /><button className="e-bouton e-bouton-ligne"><Icone nom="sortie" taille={20} />Se déconnecter</button></form>
    </div>
  );
}
