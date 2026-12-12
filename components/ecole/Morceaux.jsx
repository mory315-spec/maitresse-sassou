import Link from 'next/link';
import Icone from '@/components/ecole/Icone';
import { decouperTitre, matiere } from '@/lib/ecole-commun';

export function IconeMatiere({ m, taille = 68, icone = 34 }) {
  return <span className="e-icone-matiere" style={{ background: m.couleur, width: taille, height: taille }}><Icone nom={m.icone} taille={icone} /></span>;
}

export function Barre({ pourcent, couleur, style }) {
  return <div className="e-barre" style={style} role="progressbar" aria-valuenow={pourcent} aria-valuemin={0} aria-valuemax={100}><span style={{ width: `${Math.max(0, Math.min(100, pourcent))}%`, background: couleur }} /></div>;
}

export function CarteMatiere({ m, href }) {
  return (
    <Link href={href} className="e-carte e-matiere">
      <div className="e-matiere-haut">
        <IconeMatiere m={m} />
        <div>
          <h3>{m.nom}<Icone nom="chevron" taille={22} className="e-chevron" /></h3>
          <p>{m.pourcent} % du programme terminé</p>
        </div>
      </div>
      <Barre pourcent={m.pourcent} couleur={m.couleur} />
    </Link>
  );
}

export function LigneMatiere({ m, href }) {
  return (
    <Link href={href} className="e-carte e-ligne-matiere">
      <div>
        <IconeMatiere m={m} taille={80} icone={36} />
        <div style={{ flex: 1 }}>
          <h3>{m.nom}<Icone nom="chevron" taille={24} className="e-chevron" /></h3>
          <p>{m.pourcent} % du programme terminé</p>
        </div>
      </div>
      <Barre pourcent={m.pourcent} couleur={m.couleur} />
    </Link>
  );
}

export function Badge({ b }) {
  return (
    <div className={`e-carte e-badge ${b.obtenu ? '' : 'verrouille'}`} title={b.detail}>
      <span className="e-badge-forme" style={{ background: b.couleur }}><Icone nom={b.icone} taille={34} /></span>
      <strong>{b.nom}</strong>
      <small>{b.obtenu ? 'Obtenu' : b.detail}</small>
    </div>
  );
}

export const STATUTS = {
  termine: ['Terminé', 'cercleCoche'],
  encours: ['En cours', 'enCours'],
  afaire: ['À faire', 'cercle'],
};
export function Statut({ s }) {
  const [texte, icone] = STATUTS[s];
  return <span className={`e-statut ${s}`}><Icone nom={icone} taille={18} />{texte}</span>;
}

export function LigneLecon({ l, s }) {
  const m = matiere(l.module);
  const st = s.statut(l);
  return (
    <Link href={`/ecole/lecons/${l.id}`} className="e-carte e-ligne-lecon">
      <IconeMatiere m={m} />
      <div>
        <h3>{decouperTitre(l.titre).titre}</h3>
        <small>{m.nom} • Leçon {l.numero}</small>
        <Barre pourcent={s.pourcentLecon(l)} couleur={st === 'termine' ? '#9CC9B6' : '#EFC56A'} />
      </div>
      <Statut s={st} />
      <Icone nom="chevron" className="e-chevron" />
    </Link>
  );
}

