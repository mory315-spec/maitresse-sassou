import Link from 'next/link';
import { enfantActif, suiviEnfant, programmeDuNiveau, matiere } from '@/lib/ecole';
import { NIVEAUX } from '@/lib/niveaux';
import Icone from '@/components/ecole/Icone';
import { LigneMatiere } from '@/components/ecole/Morceaux';

export const metadata = { title: 'Les programmes' };

const COULEURS = { CP: '#F4D27E', CE1: '#BFDCCF', CE2: '#EE9C86', CM1: '#F4D27E', CM2: '#BFDCCF' };
const RESUMES = {
  CP: "Les bases de la lecture, de l'écriture et du calcul.",
  CE1: 'Consolider les fondamentaux en français et en mathématiques.',
  CE2: 'Approfondir les apprentissages en français, mathématiques et anglais.',
  CM1: 'Développer des connaissances solides et gagner en autonomie.',
  CM2: "Consolider l'ensemble des acquis et se préparer au collège.",
};

export default async function Programmes({ searchParams }) {
  const { parent, enfant } = await enfantActif();
  const { niveau: vu } = await searchParams;
  const niveau = NIVEAUX.some((n) => n.code === vu) ? vu : enfant.niveau;
  const s = await suiviEnfant(enfant, parent.profil?.fuseau || 'Asia/Dubai');
  const programme = niveau === enfant.niveau ? s.programme : await programmeDuNiveau(niveau);
  const matieres = niveau === enfant.niveau
    ? s.parMatiere
    : (programme?.modules ?? []).map((m) => ({ id: m.id, titre: m.titre, ...matiere(m.titre), pourcent: 0, total: m.lecons.length }));
  const premiere = niveau === enfant.niveau ? s.derniere : programme?.lecons[0];

  return (
    <div style={{ maxWidth: 1000 }}>
      <div className="e-entete-page"><h1>Les programmes</h1><p>Choisir la classe de mon enfant</p></div>
      <div className="e-niveaux" style={{ marginTop: 22 }}>
        {NIVEAUX.map((n) => {
          const choisi = n.code === niveau;
          return (
            <div key={n.code} className={`e-carte e-niveau ${choisi ? 'choisi' : ''}`}>
              <div className="e-niveau-haut">
                <span className="code" style={{ background: COULEURS[n.code] }}>{n.code}</span>
                <span className="age">{n.age.replace('-', '–')}</span>
                {choisi && <span className="e-niveau-coche"><Icone nom="coche" taille={20} epaisseur={3} /></span>}
              </div>
              <p>{RESUMES[n.code]}</p>
              {choisi
                ? <span className="e-bouton e-bouton-ligne">Programme sélectionné <Icone nom="coche" taille={18} /></span>
                : <Link href={`/ecole/programmes?niveau=${n.code}`} className="e-bouton e-bouton-ligne">Voir le programme <Icone nom="fleche" taille={18} /></Link>}
            </div>
          );
        })}
      </div>
      <h2 className="e-titre-section">Les matières</h2>
      {!programme && <p className="e-carte">Ce programme arrive bientôt.</p>}
      <div className="e-liste">
        {matieres.filter((m) => m.titre !== 'QUESTIONNER LE MONDE').map((m) => (
          <LigneMatiere key={m.id} m={m} href={niveau === enfant.niveau ? `/ecole/lecons?matiere=${m.id}` : `/ecole/programmes?niveau=${niveau}`} />
        ))}
      </div>
      {premiere && niveau === enfant.niveau && (
        <Link href={`/ecole/lecons/${premiere.id}`} className="e-bouton e-gros-bouton">{s.totalTerminees ? 'Continuer' : 'Commencer'} le programme {niveau} <Icone nom="fleche" taille={24} /></Link>
      )}
      {niveau !== enfant.niveau && (
        <p className="e-carte" style={{ marginTop: 18 }}>{enfant.prenom} est inscrit{''} en {enfant.niveau}. Pour changer de classe, va dans <Link href="/ecole/profil" className="e-lien-fleche">Mon profil</Link>.</p>
      )}
    </div>
  );
}
