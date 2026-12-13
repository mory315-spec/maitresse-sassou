import Link from 'next/link';
import QuizDemo from '@/components/QuizDemo';

export const metadata = {
  title: 'Essayer une leçon : la table de 7',
  description: 'Essaie gratuitement, sans inscription, une leçon de mathématiques de CE2 sur SassouSchool : la table de 7, puis un quiz corrigé automatiquement.',
};

const Points = ({ lignes, couleur }) => (
  <span className="lecon-demo-points" style={{ '--c': couleur }} aria-hidden="true">
    {Array.from({ length: lignes * 7 }, (_, i) => <i key={i} />)}
  </span>
);

export default function LeconDecouverte() {
  return (
    <main>
      <section className="r-section r-bandeau">
        <div className="r-conteneur r-centre">
          <p className="r-surtitre">Leçon découverte / CE2 / Mathématiques</p>
          <h1 className="prog2-titre">La table de 7</h1>
        </div>
      </section>
      <section className="r-section" style={{ background: 'var(--menthe-clair)' }}>
        <div className="r-conteneur r-deux lecon-demo">
          <div>
            <h2 className="r-titre r-gauche">Comment retrouver <strong>7 × 8</strong> ?</h2>
            <p className="r-texte">Imagine 8 boîtes de 7 crayons. Pour les compter, sépare les boîtes en deux groupes.</p>
            <div className="lecon-demo-groupes"><Points lignes={5} couleur="#287D6C" /><Points lignes={3} couleur="#F28368" /></div>
            <p className="lecon-demo-calcul"><strong>5 × 7 = 35</strong> <span>et</span> <strong>3 × 7 = 21</strong></p>
            <div className="r-carte r-carte-bandeau lecon-demo-retenir" style={{ '--bandeau': 'var(--soleil)' }}>
              <h3>À retenir</h3>
              <p>7 × 8 = 35 + 21 = <strong>56</strong></p>
            </div>
          </div>
          <QuizDemo />
        </div>
      </section>
      <section className="r-section">
        <div className="r-conteneur r-boutons r-centre-flex" style={{ marginTop: 0 }}>
          <Link href="/programmes" className="r-bouton">Choisir sa classe</Link>
          <Link href="/inscription" className="r-bouton r-bouton-contour">Créer mon compte parent</Link>
        </div>
      </section>
    </main>
  );
}
