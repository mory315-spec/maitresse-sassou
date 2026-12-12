import Link from 'next/link';
import { supabaseServeur } from '@/lib/supabase/server';
import { NIVEAUX } from '@/lib/niveaux';

export const metadata = {
  title: 'SassouSchool',
  description: "SassouSchool, les programmes en ligne de Maîtresse Sassou : du CP au CM2, des leçons claires et des quiz pour que ton enfant avance à son rythme, où qu'il vive.",
};

const etapes = [
  ['1', 'Choisis la classe', "Tu choisis le programme de la classe de ton enfant, du CP au CM2."],
  ['2', 'Ton enfant lit la leçon', "Une explication courte, des exemples et un encadré « À retenir » pour chaque notion."],
  ['3', 'Il fait le quiz', "Quelques questions vérifient qu'il a bien compris. Il peut réessayer autant qu'il veut."],
  ['4', 'Il passe à l\'étape suivante', "Il avance à son rythme et peut relire chaque leçon quand il le souhaite."],
];

const atouts = [
  ['📚', 'Les programmes officiels', "Les notions suivent l'année scolaire française, classe par classe."],
  ['🌍', 'Pensé pour les expatriés', "Adapté aux enfants scolarisés dans une école française, britannique, bilingue ou internationale."],
  ['🧒', 'Au rythme de ton enfant', "Pas de minuteur, pas de pression : il revient sur une leçon autant de fois qu'il en a besoin."],
  ['📱', 'Partout', "Sur ordinateur, tablette ou téléphone, à la maison comme en voyage."],
];

export default async function SassouSchool() {
  const supabase = await supabaseServeur();
  const { data } = await supabase.from('programmes').select('niveau, modules(titre, lecons(id))').eq('publie', true);
  const total = (data ?? []).reduce((t, p) => t + p.modules.reduce((s, m) => s + m.lecons.length, 0), 0);
  const parNiveau = Object.fromEntries((data ?? []).map((p) => [p.niveau, p.modules.reduce((s, m) => s + m.lecons.length, 0)]));

  return (
    <main>
      <section style={{ background: 'var(--vert)', color: 'var(--blanc)' }}>
        <div className="conteneur ecole-hero">
          <p className="surtitre" style={{ color: 'inherit', opacity: 0.85 }}>LES PROGRAMMES EN LIGNE DE MAÎTRESSE SASSOU</p>
          <h1 style={{ color: 'inherit', fontSize: 'clamp(36px, 6vw, 60px)' }}>SassouSchool</h1>
          <p style={{ fontSize: 20, maxWidth: 640, color: 'inherit' }}>Où qu'il vive dans le monde, ton enfant suit le programme de sa classe, du CP au CM2. Il lit une leçon claire, fait un petit quiz et avance à son rythme.</p>
          <div className="ecole-chiffres">
            <span><strong>5</strong> classes, du CP au CM2</span>
            {total > 0 && <span><strong>{total}</strong> leçons avec quiz</span>}
            <span><strong>Un compte parent</strong> pour tous vos enfants</span>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <Link href="/ecole" className="bouton bouton-clair">Entrer dans SassouSchool</Link>
            <Link href="/inscription" className="bouton" style={{ border: '2px solid #fff' }}>Créer un compte parent</Link>
          </div>
        </div>
      </section>

      <section className="conteneur section" style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
        <div style={{ maxWidth: 720, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <h2 className="section-titre">Qu'est-ce que <strong>SassouSchool</strong> ?</h2>
          <p style={{ fontSize: 18 }}>SassouSchool rassemble les programmes de Maîtresse Sassou en ligne. Chaque programme reprend les notions de l'année en français, en mathématiques et en anglais, avec des leçons écrites simplement et des exercices corrigés automatiquement.</p>
          <p style={{ fontSize: 18 }}>Ton enfant peut l'utiliser seul ou avec toi, pour réviser, rattraper une notion ou garder le lien avec l'école française.</p>
        </div>
        <div className="grille">
          {atouts.map(([i, t, d]) => (
            <div key={t} className="carte"><span style={{ fontSize: 30 }} aria-hidden="true">{i}</span><h3>{t}</h3><p>{d}</p></div>
          ))}
        </div>
      </section>

      <section className="section" style={{ background: 'var(--peche)' }}>
        <div className="conteneur" style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          <h2 className="section-titre">Comment <strong>ça marche</strong> ?</h2>
          <ol className="ecole-etapes">
            {etapes.map(([n, t, d]) => (
              <li key={n} className="carte"><span className="ecole-numero">{n}</span><h3>{t}</h3><p>{d}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="conteneur section" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        <h2 className="section-titre">Les <strong>classes</strong></h2>
        <div className="ecole-niveaux">
          {NIVEAUX.map((n) => (
            <Link key={n.code} href="/programmes" className="ecole-niveau" style={{ background: n.fond, color: n.texte }}>
              <strong>{n.code}</strong>
              <span>{n.age}</span>
              {parNiveau[n.code] ? <span>{parNiveau[n.code]} leçons</span> : null}
            </Link>
          ))}
        </div>
        <div className="encart ligne-admin" style={{ background: 'var(--menthe-clair)' }}>
          <p style={{ color: 'var(--titre)' }}>Tu veux un accompagnement en plus du programme ? Maîtresse Sassou donne aussi des cours particuliers en direct.</p>
          <Link href="/appel-decouverte" className="bouton">Réserver un appel gratuit</Link>
        </div>
        <Link href="/ecole" className="bouton" style={{ alignSelf: 'center' }}>Entrer dans SassouSchool →</Link>
      </section>
    </main>
  );
}
