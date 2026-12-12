import Link from 'next/link';
import { enfantActif, suiviEnfant, decouperTitre, matiere } from '@/lib/ecole';
import Icone from '@/components/ecole/Icone';
import { Barre, LigneLecon } from '@/components/ecole/Morceaux';

export const metadata = { title: 'Mes leçons' };

export default async function MesLecons({ searchParams }) {
  const { parent, enfant } = await enfantActif();
  const s = await suiviEnfant(enfant, parent.profil?.fuseau || 'Asia/Dubai');
  const { matiere: filtre, statut } = await searchParams;
  const modules = (s.programme?.modules ?? []).filter((m) => !filtre || m.id === filtre);
  const d = s.derniere;
  const garder = (l) => !statut || s.statut(l) === statut;

  return (
    <div style={{ maxWidth: 1000 }}>
      <div className="e-entete-page"><h1>Mes leçons</h1><p>Reprends où tu t'es arrêté.</p></div>
      {d && (
        <section className="e-reprendre" style={{ minHeight: 0 }}>
          <p className="e-surtitre">Dernière leçon</p>
          <h2 style={{ maxWidth: 'none' }}>{decouperTitre(d.titre).titre}</h2>
          <p>{matiere(d.module).nom} • Leçon {d.numero}</p>
          <div className="e-reprendre-barre" style={{ maxWidth: 'none' }}><Barre pourcent={s.pourcentLecon(d)} couleur="#F0C45C" /></div>
          <Link href={`/ecole/lecons/${d.id}`} className="e-bouton e-bouton-clair" style={{ position: 'static', marginTop: 20, borderRadius: 14 }}>Continuer <Icone nom="fleche" taille={20} /></Link>
        </section>
      )}
      <nav className="e-filtres" aria-label="Filtrer par matière">
        <Link href="/ecole/lecons" className={!filtre ? 'actif' : ''}>Toutes</Link>
        {(s.programme?.modules ?? []).map((m) => <Link key={m.id} href={`/ecole/lecons?matiere=${m.id}`} className={filtre === m.id ? 'actif' : ''}>{matiere(m.titre).court}</Link>)}
      </nav>
      {!s.programme && <p className="e-carte">Le programme de ta classe arrive bientôt.</p>}
      {modules.map((m) => {
        let branche = null;
        return (
          <section key={m.id}>
            {!filtre && <h2 className="e-titre-section" style={{ fontSize: 26 }}>{matiere(m.titre).nom}</h2>}
            <div className="e-liste">
              {m.lecons.filter(garder).map((l) => {
                const b = decouperTitre(l.titre).branche;
                const titreBranche = b && b !== branche ? (branche = b) : null;
                return (
                  <div key={l.id} style={{ display: 'contents' }}>
                    {titreBranche && <h3 className="e-branche">{titreBranche}</h3>}
                    <LigneLecon l={l} s={s} />
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
