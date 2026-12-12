import Link from 'next/link';
import { enfantActif, suiviEnfant, decouperTitre, matiere, dureeTexte } from '@/lib/ecole';
import Icone from '@/components/ecole/Icone';
import { LigneMatiere, Badge } from '@/components/ecole/Morceaux';

export const metadata = { title: 'Ma progression' };

export default async function Progression() {
  const { parent, enfant } = await enfantActif();
  const fuseau = parent.profil?.fuseau || 'Asia/Dubai';
  const s = await suiviEnfant(enfant, fuseau);
  const titre = (id) => { const l = s.lecons.find((x) => x.id === id); return l ? decouperTitre(l.titre).titre : 'Leçon'; };
  const date = new Intl.DateTimeFormat('fr-FR', { timeZone: fuseau, day: 'numeric', month: 'short' });

  return (
    <div style={{ maxWidth: 1000 }}>
      <div className="e-entete-page"><h1>Progression</h1><p>Suivez les progrès de {enfant.prenom}.</p></div>
      <div className="e-duo" style={{ marginTop: 22 }}>
        <div className="e-carte e-stat"><Icone nom="cercleCoche" taille={34} style={{ color: '#2E8A6B' }} /><strong>{s.totalTerminees}</strong><span>Leçons terminées</span></div>
        <div className="e-carte e-stat"><Icone nom="trophee" taille={34} style={{ color: '#D9A320' }} /><strong>{s.reussites}</strong><span>Réussites</span></div>
      </div>

      <h2 className="e-titre-section">Par matière</h2>
      <div className="e-liste">{s.parMatiere.map((m) => <LigneMatiere key={m.id} m={m} href={`/ecole/lecons?matiere=${m.id}`} />)}</div>

      <h2 className="e-titre-section">Cette semaine</h2>
      <div className="e-carte e-semaine">
        <div><Icone nom="calendrier" taille={30} style={{ color: '#2E8A6B' }} /><div><strong>{s.leconsSemaine}</strong>Leçons terminées</div></div>
        <div><Icone nom="trophee" taille={30} style={{ color: '#D9A320' }} /><div><strong>{s.quizSemaine}</strong>Quiz réussi{s.quizSemaine > 1 ? 's' : ''}</div></div>
      </div>
      <p style={{ margin: '12px 4px 0' }}>Objectif : {Math.min(s.leconsSemaine, s.objectif)} / {s.objectif} leçons · Temps d'apprentissage : {dureeTexte(s.secondesSemaine)}</p>

      <h2 className="e-titre-section">Mes réussites</h2>
      <div className="e-badges">{s.badges.filter((b) => b.obtenu).slice(0, 6).map((b) => <Badge key={b.id} b={b} />)}</div>
      {!s.reussites && <p className="e-carte">Termine ta première leçon pour obtenir ta première réussite !</p>}
      <Link href="/ecole/reussites" className="e-lien-fleche" style={{ marginTop: 12 }}>Voir toutes les réussites <Icone nom="fleche" taille={18} /></Link>

      <h2 className="e-titre-section">Notions à revoir</h2>
      {s.aRevoir.length ? (
        <div className="e-liste">{s.aRevoir.map((l) => (
          <Link key={l.id} href={`/ecole/lecons/${l.id}`} className="e-carte e-ligne-lecon"><div><h3>{decouperTitre(l.titre).titre}</h3><small>{matiere(l.module).nom} • Leçon {l.numero}</small></div><Icone nom="chevron" className="e-chevron" /></Link>
        ))}</div>
      ) : <p className="e-carte">Aucune notion à revoir pour le moment.</p>}

      <h2 className="e-titre-section">Notions acquises</h2>
      {s.acquises.length ? <p className="e-carte">{s.acquises.map((l) => decouperTitre(l.titre).titre).join(' · ')}</p> : <p className="e-carte">Les notions acquises apparaîtront ici.</p>}

      <h2 className="e-titre-section">Résultats aux quiz</h2>
      {s.resultats.length ? (
        <div className="e-carte"><table className="e-tableau"><thead><tr><th>Date</th><th>Leçon</th><th>Résultat</th></tr></thead><tbody>
          {s.resultats.slice(0, 15).map((r, i) => <tr key={i}><td>{date.format(new Date(r.cree_le))}</td><td>{titre(r.lecon_id)}</td><td>{r.justes} / {r.total}</td></tr>)}
        </tbody></table></div>
      ) : <p className="e-carte">Aucun quiz terminé pour le moment.</p>}
    </div>
  );
}
