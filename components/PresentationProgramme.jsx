import Link from 'next/link';
import { NIVEAUX } from '@/lib/niveaux';
import { PRESENTATIONS } from '@/lib/presentations';

const libelle = (t) => t.charAt(0) + t.slice(1).toLowerCase();
const CYCLE = { CP: 'CYCLE 2', CE1: 'CYCLE 2', CE2: 'CYCLE 2', CM1: 'CYCLE 3', CM2: 'CYCLE 3' };

// Page de présentation d'un programme (maquette « Programme CM1 »)
export default function PresentationProgramme({ parcours, lienDebut }) {
  const n = NIVEAUX.find((x) => x.code === parcours.niveau);
  const p = PRESENTATIONS[parcours.niveau] ?? {};
  const modules = parcours.modules.filter((m) => m.lecons.length);
  const nb = parcours.etapes.length;
  return (
    <main>
      <section className="r-section r-bandeau" style={{ background: 'var(--peche)' }}>
        <div className="r-conteneur r-centre">
          <p className="r-surtitre">{n ? `${n.age.replace('-', '–').toUpperCase()} / ` : ''}{CYCLE[parcours.niveau] ?? ''}</p>
          <h1 className="prog2-titre">Programme {parcours.niveau}</h1>
          <p className="prog2-chiffres"><span>{nb} leçons avec quiz</span><span aria-hidden="true">·</span><span>{modules.length} matières</span><span aria-hidden="true">·</span><span>Sans minuteur</span></p>
          <Link href={lienDebut} className="r-bouton">Commencer le programme</Link>
        </div>
      </section>

      <section className="r-section prog2-corps">
        <div className="r-conteneur prog2-grille">
          <div>
            <h2 className="r-titre r-gauche">Au programme <strong>cette année</strong></h2>
            {p.annee && <p className="r-texte">{p.annee}</p>}
            <div className="prog2-matieres">
              {modules.map((m) => (
                <details key={m.id}>
                  <summary><strong>{libelle(m.titre)}</strong><span>{m.lecons.length} leçon{m.lecons.length > 1 ? 's' : ''}</span><span aria-hidden="true" className="prog2-plus">+</span></summary>
                  <ol>{m.lecons.map((l) => <li key={l.id}>{l.titre.split(' · ').pop()}</li>)}</ol>
                </details>
              ))}
            </div>
          </div>
          <aside className="r-carte r-carte-bandeau prog2-encart" style={{ '--bandeau': 'var(--menthe)' }}>
            <img src="/accompagnements/soutien.jpg" alt="" width="194" height="110" />
            <h3>Comment se déroule une étape ?</h3>
            <p>Ton enfant lit une courte explication, observe les exemples et retrouve l’essentiel dans l’encadré « À retenir ».</p>
            <p>Il répond ensuite au quiz. Il peut relire la leçon et réessayer avant de passer à la suite.</p>
            <Link href="/programmes" className="r-lien">Revoir toutes les classes →</Link>
          </aside>
        </div>
      </section>
    </main>
  );
}
