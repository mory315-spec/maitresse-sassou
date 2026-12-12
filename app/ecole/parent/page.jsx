import Link from 'next/link';
import { parentConnecte, suiviEnfant, niveauInfo, quandTexte, dureeTexte } from '@/lib/ecole';
import { Avatar } from '@/components/ecole/Coque';
import Icone from '@/components/ecole/Icone';
import { Barre } from '@/components/ecole/Morceaux';

export const metadata = { title: 'Espace parent' };
const COULEURS = { CP: '#F4D27E', CE1: '#F0CF72', CE2: '#EE9C86', CM1: '#BFDCCF', CM2: '#BFDCCF' };
const BARRES = ['#EFC56A', '#9CC9B6', '#E7957F'];

export default async function EspaceParent() {
  const parent = await parentConnecte();
  const fuseau = parent.profil?.fuseau || 'Asia/Dubai';
  const suivis = await Promise.all(parent.enfants.map((e) => suiviEnfant(e, fuseau)));
  const derniere = suivis.map((s) => s.derniereActivite).filter(Boolean).sort().reverse()[0] ?? null;
  const temps = suivis.reduce((t, s) => t + s.secondesSemaine, 0);
  const quiz = suivis.reduce((t, s) => t + s.quizReussis, 0);

  return (
    <div style={{ maxWidth: 1000 }}>
      <div className="e-entete-page"><h1>Espace parent</h1><p>Suivez vos enfants simplement.</p></div>
      <section className="e-carte" style={{ marginTop: 22 }}>
        <h2 style={{ fontSize: 30 }}>Mes enfants</h2>
        {!parent.enfants.length && <p>Ajoutez le profil de votre enfant pour commencer.</p>}
        {parent.enfants.map((e, i) => (
          <Link key={e.id} href={`/ecole/parent/${e.id}`} className="e-enfant-ligne">
            <Avatar avatar={e.avatar} taille={104} />
            <div>
              <h3>{e.prenom}{e.niveau && <span className="e-badge-niveau" style={{ background: COULEURS[e.niveau] ?? '#EFE9E0' }}>{e.niveau}</span>}</h3>
              <p>{suivis[i].pourcentGeneral} % du programme terminé</p>
              <Barre pourcent={suivis[i].pourcentGeneral} couleur={BARRES[i % BARRES.length]} />
            </div>
            <Icone nom="chevron" taille={26} className="e-chevron" />
          </Link>
        ))}
      </section>

      <h2 className="e-titre-section">Suivi rapide</h2>
      <div className="e-trio">
        <div className="e-carte"><Icone nom="calendrier" taille={34} style={{ color: '#2E8A6B' }} /><strong>{quandTexte(derniere, fuseau)}</strong><span>Dernière activité</span></div>
        <div className="e-carte"><Icone nom="horloge" taille={34} style={{ color: '#D9A320' }} /><strong>{dureeTexte(temps)}</strong><span>Temps passé cette semaine</span></div>
        <div className="e-carte"><Icone nom="trophee" taille={34} style={{ color: '#E07A66' }} /><strong>{quiz}</strong><span>Quiz réussis</span></div>
      </div>

      <h2 className="e-titre-section">Actions</h2>
      <div className="e-liste">
        <Link href="/ecole/parent/ajouter" className="e-carte e-action"><span className="e-action-icone" style={{ background: '#CFE6DA', color: '#2F6E5F' }}><Icone nom="ajoutProfil" taille={32} /></span><span>Ajouter un enfant</span><Icone nom="chevron" className="e-chevron" /></Link>
        <Link href={parent.enfants[0] ? `/ecole/parent/${parent.enfants[0].id}` : '/ecole/parent/ajouter'} className="e-carte e-action"><span className="e-action-icone" style={{ background: '#E7957F', color: '#1F5D50' }}><Icone nom="barres" taille={32} /></span><span>Voir les statistiques</span><Icone nom="chevron" className="e-chevron" /></Link>
      </div>
    </div>
  );
}
