import Link from 'next/link';
import { NIVEAUX } from '@/lib/niveaux';

export default function NiveauxEcole({ parNiveau = {} }) {
  return (
    <div className="conteneur" style={{ paddingBottom: 48 }}>
      <div className="ecole-niveaux">
        {NIVEAUX.map((n) => (
          <Link key={n.code} href="/programmes" className="ecole-niveau" style={{ background: n.fond, color: n.texte }}>
            <strong>{n.code}</strong>
            <span>{n.age}</span>
            {parNiveau[n.code] ? <span>{parNiveau[n.code]} leçons</span> : null}
          </Link>
        ))}
      </div>
    </div>
  );
}
