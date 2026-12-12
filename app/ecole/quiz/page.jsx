import Link from 'next/link';
import { enfantActif, suiviEnfant, decouperTitre, matiere } from '@/lib/ecole';

export const metadata = { title: 'Mes quiz' };

export default async function Quiz() {
  const { parent, enfant } = await enfantActif();
  const fuseau = parent.profil?.fuseau || 'Asia/Dubai';
  const s = await suiviEnfant(enfant, fuseau);
  const date = new Intl.DateTimeFormat('fr-FR', { timeZone: fuseau, day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
  return (
    <div style={{ maxWidth: 1000 }}>
      <div className="e-entete-page"><h1>Mes quiz</h1><p>{s.quizReussis} quiz réussi{s.quizReussis > 1 ? 's' : ''} sans erreur sur {s.resultats.length} terminé{s.resultats.length > 1 ? 's' : ''}.</p></div>
      {s.resultats.length ? (
        <div className="e-carte" style={{ marginTop: 22 }}><table className="e-tableau"><thead><tr><th>Date</th><th>Leçon</th><th>Matière</th><th>Résultat</th></tr></thead><tbody>
          {s.resultats.map((r, i) => {
            const l = s.lecons.find((x) => x.id === r.lecon_id);
            return <tr key={i}><td>{date.format(new Date(r.cree_le))}</td><td>{l ? <Link href={`/ecole/lecons/${l.id}`}>{decouperTitre(l.titre).titre}</Link> : 'Leçon'}</td><td>{l ? matiere(l.module).nom : ''}</td><td>{r.justes} / {r.total}</td></tr>;
          })}
        </tbody></table></div>
      ) : <p className="e-carte" style={{ marginTop: 22 }}>Tu n'as pas encore terminé de quiz. <Link href="/ecole/lecons" className="e-lien-fleche">Commencer une leçon →</Link></p>}
    </div>
  );
}
