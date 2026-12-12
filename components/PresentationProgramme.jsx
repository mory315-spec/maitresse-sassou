import Link from 'next/link';
import { NIVEAUX } from '@/lib/niveaux';
import { PRESENTATIONS } from '@/lib/presentations';

const libelle = (t) => t.charAt(0) + t.slice(1).toLowerCase();

export default function PresentationProgramme({ parcours, lienDebut }) {
  const n = NIVEAUX.find((x) => x.code === parcours.niveau);
  const p = PRESENTATIONS[parcours.niveau] ?? {};
  const nb = parcours.etapes.length;
  return (
    <main>
      <section style={{ background: n?.fond ?? 'var(--peche)', color: n?.texte ?? 'var(--titre)' }}>
        <div className="conteneur prog-hero">
          <Link href="/programmes" className="petit" style={{ color: 'inherit' }}>← Tous les programmes</Link>
          <p className="surtitre" style={{ color: 'inherit', opacity: 0.85 }}>PROGRAMME {parcours.niveau} · {n?.age}</p>
          <h1 style={{ color: 'inherit', fontSize: 'clamp(32px, 5vw, 48px)' }}>{parcours.titre}</h1>
          {p.accroche && <p style={{ fontSize: 20, color: 'inherit' }}>{p.accroche}</p>}
          <div className="prog-chiffres">
            <span><strong>{nb}</strong> étapes</span>
            <span><strong>{parcours.modules.length}</strong> matières</span>
            <span><strong>À son rythme</strong>, sans limite de temps</span>
          </div>
          <Link href={lienDebut} className="bouton bouton-clair" style={{ alignSelf: 'flex-start' }}>Commencer le programme</Link>
        </div>
      </section>

      <section className="conteneur section prog-corps">
        <div className="prog-texte">
          <h2>Présentation du programme</h2>
          {p.intro && <p style={{ fontSize: 18 }}>{p.intro}</p>}
          {p.objectifs?.length > 0 && (
            <>
              <h3>Dans ce programme, nous allons voir :</h3>
              <ul className="prog-objectifs">{p.objectifs.map((o) => <li key={o}>{o}</li>)}</ul>
            </>
          )}

          <h2>Comment ça se passe ?</h2>
          <ol className="prog-etapes">
            <li><strong>Ton enfant lit la leçon.</strong> Une explication courte, avec des exemples et un encadré « À retenir ».</li>
            <li><strong>Il fait les exercices.</strong> Un petit quiz vérifie qu'il a bien compris la notion.</li>
            <li><strong>Il passe à l'étape suivante.</strong> Il avance à son rythme et peut relire chaque leçon quand il veut.</li>
          </ol>

          <h2>Le contenu du programme</h2>
          <div className="prog-modules">
            {parcours.modules.map((m) => (
              <details key={m.id} className="carte">
                <summary><strong>{libelle(m.titre)}</strong> <span className="petit">· {m.lecons.length} étapes</span></summary>
                <ol>{m.lecons.map((l) => <li key={l.id}>{l.titre}</li>)}</ol>
              </details>
            ))}
          </div>
        </div>

        <aside className="carte prog-encart">
          <h3>Programme {parcours.niveau}</h3>
          <p className="petit">{n?.description}</p>
          <ul>
            <li>{nb} étapes : une leçon et un quiz</li>
            <li>Français, mathématiques, anglais et découverte du monde</li>
            <li>Sur ordinateur, tablette ou téléphone</li>
          </ul>
          <Link href={lienDebut} className="bouton">Commencer le programme</Link>
          <Link href="/appel-decouverte" className="petit">Une question ? Réserve un appel gratuit de 15 min</Link>
        </aside>
      </section>
    </main>
  );
}
