import Link from 'next/link';
import { notFound } from 'next/navigation';
import { parentConnecte, suiviEnfant, niveauInfo, quandTexte, dureeTexte, decouperTitre, matiere } from '@/lib/ecole';
import { choisirEnfant } from '@/app/ecole/actions';
import { Avatar } from '@/components/ecole/Coque';
import Icone from '@/components/ecole/Icone';
import { LigneMatiere } from '@/components/ecole/Morceaux';
import FormulaireEnfant from '@/components/ecole/FormulaireEnfant';

export const metadata = { title: 'Suivi de mon enfant' };

export default async function SuiviEnfant({ params, searchParams }) {
  const { id } = await params;
  const { ok } = await searchParams;
  const parent = await parentConnecte();
  const enfant = parent.enfants.find((e) => e.id === id);
  if (!enfant) notFound();
  const fuseau = parent.profil?.fuseau || 'Asia/Dubai';
  const s = await suiviEnfant(enfant, fuseau);
  const n = niveauInfo(enfant.niveau);
  const date = new Intl.DateTimeFormat('fr-FR', { timeZone: fuseau, day: 'numeric', month: 'short' });
  const titre = (lid) => { const l = s.lecons.find((x) => x.id === lid); return l ? decouperTitre(l.titre).titre : 'Leçon'; };

  return (
    <div style={{ maxWidth: 1000 }}>
      <Link href="/ecole/parent" className="e-lien-fleche"><Icone nom="retour" taille={18} />Espace parent</Link>
      <div className="e-carte" style={{ display: 'flex', alignItems: 'center', gap: 22, marginTop: 14, flexWrap: 'wrap' }}>
        <Avatar avatar={enfant.avatar} taille={100} />
        <div style={{ flex: 1, minWidth: 200 }}>
          <h1 style={{ fontSize: 36 }}>{enfant.prenom}</h1>
          <p style={{ margin: '4px 0 0', fontSize: 19 }}>{n ? `${n.code} · ${n.age}` : 'Classe à choisir'} · {s.pourcentGeneral} % du programme terminé</p>
        </div>
        <form action={choisirEnfant}><input type="hidden" name="enfant" value={enfant.id} /><button className="e-bouton">Ouvrir sa session <Icone nom="fleche" taille={20} /></button></form>
      </div>
      {ok && <p className="e-message" style={{ marginTop: 16 }}>Profil enregistré.</p>}

      <div className="e-trio" style={{ marginTop: 18 }}>
        <div className="e-carte"><Icone nom="calendrier" taille={30} style={{ color: '#2E8A6B' }} /><strong>{quandTexte(s.derniereActivite, fuseau)}</strong><span>Dernière activité</span></div>
        <div className="e-carte"><Icone nom="horloge" taille={30} style={{ color: '#D9A320' }} /><strong>{dureeTexte(s.secondesSemaine)}</strong><span>Temps d'apprentissage cette semaine</span></div>
        <div className="e-carte"><Icone nom="trophee" taille={30} style={{ color: '#E07A66' }} /><strong>{s.quizReussis}</strong><span>Quiz réussis</span></div>
      </div>

      <h2 className="e-titre-section">Progression par matière</h2>
      <div className="e-liste">{s.parMatiere.map((m) => <LigneMatiere key={m.id} m={{ ...m, nom: `${m.nom} · ${m.terminees}/${m.total}` }} href={`/ecole/parent/${enfant.id}`} />)}</div>

      <h2 className="e-titre-section">Difficultés : notions à revoir</h2>
      {s.aRevoir.length ? <ul className="e-carte" style={{ paddingLeft: 40 }}>{s.aRevoir.map((l) => <li key={l.id}>{decouperTitre(l.titre).titre} <small>({matiere(l.module).nom})</small></li>)}</ul> : <p className="e-carte">Aucune difficulté repérée pour le moment.</p>}

      <h2 className="e-titre-section">Notions acquises</h2>
      {s.acquises.length ? <p className="e-carte">{s.acquises.map((l) => decouperTitre(l.titre).titre).join(' · ')}</p> : <p className="e-carte">Les notions acquises apparaîtront ici.</p>}

      <h2 className="e-titre-section">Résultats</h2>
      {s.resultats.length ? (
        <div className="e-carte"><table className="e-tableau"><thead><tr><th>Date</th><th>Leçon</th><th>Résultat</th></tr></thead><tbody>
          {s.resultats.slice(0, 20).map((r, i) => <tr key={i}><td>{date.format(new Date(r.cree_le))}</td><td>{titre(r.lecon_id)}</td><td>{r.justes} / {r.total}</td></tr>)}
        </tbody></table></div>
      ) : <p className="e-carte">Aucun quiz terminé pour le moment.</p>}

      <h2 className="e-titre-section">Modifier le profil</h2>
      <div className="e-carte"><FormulaireEnfant enfant={enfant} retour={`/ecole/parent/${enfant.id}`} /></div>
    </div>
  );
}
