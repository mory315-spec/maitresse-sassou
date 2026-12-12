import { enfantActif, suiviEnfant } from '@/lib/ecole';
import { Badge } from '@/components/ecole/Morceaux';

export const metadata = { title: 'Mes réussites' };

export default async function Reussites() {
  const { parent, enfant } = await enfantActif();
  const s = await suiviEnfant(enfant, parent.profil?.fuseau || 'Asia/Dubai');
  return (
    <div style={{ maxWidth: 1000 }}>
      <div className="e-entete-page"><h1>Mes réussites</h1><p>{s.reussites} réussite{s.reussites > 1 ? 's' : ''} obtenue{s.reussites > 1 ? 's' : ''} sur {s.badges.length}. Chaque leçon te rapproche de la suivante !</p></div>
      <h2 className="e-titre-section">Obtenues</h2>
      {s.reussites ? <div className="e-badges">{s.badges.filter((b) => b.obtenu).map((b) => <Badge key={b.id} b={b} />)}</div> : <p className="e-carte">Termine ta première leçon pour obtenir ta première réussite.</p>}
      <h2 className="e-titre-section">À découvrir</h2>
      <div className="e-badges">{s.badges.filter((b) => !b.obtenu).map((b) => <Badge key={b.id} b={b} />)}</div>
    </div>
  );
}
