import Link from 'next/link';
import { enfantActif, suiviEnfant } from '@/lib/ecole';
import { LigneLecon } from '@/components/ecole/Morceaux';

export const metadata = { title: 'Mes exercices' };

export default async function Exercices() {
  const { parent, enfant } = await enfantActif();
  const s = await suiviEnfant(enfant, parent.profil?.fuseau || 'Asia/Dubai');
  const aFaire = [s.derniere, ...s.prochaines].filter(Boolean);
  return (
    <div style={{ maxWidth: 1000 }}>
      <div className="e-entete-page"><h1>Mes exercices</h1><p>Chaque leçon se termine par des exercices corrigés.</p></div>
      <h2 className="e-titre-section">À faire maintenant</h2>
      {aFaire.length ? <div className="e-liste">{aFaire.map((l) => <LigneLecon key={l.id} l={l} s={s} />)}</div> : <p className="e-carte">Tous les exercices de ton programme sont faits. Bravo !</p>}
      <h2 className="e-titre-section">À refaire pour t'entraîner</h2>
      {s.aRevoir.length ? <div className="e-liste">{s.aRevoir.map((l) => <LigneLecon key={l.id} l={l} s={s} />)}</div> : <p className="e-carte">Rien à refaire pour le moment.</p>}
      <p style={{ marginTop: 18 }}><Link href="/ecole/lecons" className="e-lien-fleche">Voir toutes les leçons →</Link></p>
    </div>
  );
}
