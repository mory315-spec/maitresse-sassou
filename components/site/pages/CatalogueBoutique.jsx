import Link from 'next/link';
import { LIVRETS, NIVEAUX_LIVRETS, ORDRE_MATIERES, couverture, apercu, prixLivret, titreCourt } from '@/lib/livrets';

const BANDEAU = { Français: 'var(--corail)', Mathématiques: 'var(--soleil)', Anglais: 'var(--menthe)' };
const GROUPES_CP = [['Je découvre', 'Les premiers livrets'], ['Je progresse', 'Pour continuer l’année :'], ['Je réussis', 'Pour finir l’année :']];

function Carte({ l }) {
  return (
    <article className="r-carte r-carte-bandeau livret2" style={{ '--bandeau': BANDEAU[l.matiere] ?? 'var(--vert)' }}>
      <div className="livret2-haut">
        <a href={apercu(l)} target="_blank" rel="noopener noreferrer" aria-label={`Aperçu gratuit : ${l.titre}`}>
          <img src={couverture(l)} alt={`Couverture : ${l.titre}`} width="100" height="141" loading="lazy" />
        </a>
        <div>
          <h3>{l.matiere}</h3>
          <p className="livret2-titre">{titreCourt(l.titre)}</p>
          <p className="livret2-prix">{prixLivret(l.prixCentimes)}</p>
          <a href={apercu(l)} target="_blank" rel="noopener noreferrer" className="livret2-apercu">Aperçu gratuit <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <Link href={`/boutique/commander?livret=${l.slug}`} className="r-bouton livret2-commander">Commander</Link>
    </article>
  );
}

// Catalogue des livrets (maquette « Mes livrets à imprimer ou à utiliser sur tablette »)
export default async function CatalogueBoutique({ searchParams }) {
  const { niveau: demande } = (await searchParams) ?? {};
  const disponibles = NIVEAUX_LIVRETS.filter((n) => LIVRETS.some((l) => l.niveau === n));
  const niveau = disponibles.includes(demande) ? demande : disponibles[0];
  const enPreparation = NIVEAUX_LIVRETS.filter((n) => !disponibles.includes(n));
  const liste = LIVRETS.filter((l) => l.niveau === niveau).sort((a, b) => ORDRE_MATIERES.indexOf(a.matiere) - ORDRE_MATIERES.indexOf(b.matiere));
  const groupes = niveau === 'CP'
    ? GROUPES_CP.map(([cle, titre]) => [titre, liste.filter((l) => titreCourt(l.titre) === cle)]).filter(([, g]) => g.length)
    : [['Les livrets', liste]];
  return (
    <>
      <div className="boutique2-niveaux">
        <nav aria-label="Choisir une classe" className="boutique2-classes">
          {disponibles.map((n, i) => (
            <span key={n}>{i > 0 && <span aria-hidden="true" className="boutique2-point">·</span>}<Link href={`/boutique?niveau=${n}`} aria-current={n === niveau ? 'page' : undefined}>{n}</Link></span>
          ))}
        </nav>
        {enPreparation.length > 0 && <p>{enPreparation.join(' et ')} en préparation</p>}
      </div>
      <section className="r-section boutique2" id={`livrets-${niveau}`}>
        <div className="r-conteneur">
          {groupes.map(([titre, g]) => (
            <div key={titre} className="boutique2-groupe">
              <h2 className="r-titre">{titre} <strong>du {niveau}</strong></h2>
              <div className="r-cartes r-col-3">{g.map((l) => <Carte key={l.slug} l={l} />)}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
