import Link from 'next/link';
import { enfantActif, suiviEnfant, niveauInfo, decouperTitre, matiere } from '@/lib/ecole';
import Icone from '@/components/ecole/Icone';
import { Barre, CarteMatiere } from '@/components/ecole/Morceaux';

export const metadata = { title: 'Tableau de bord' };

export default async function TableauDeBord() {
  const { parent, enfant } = await enfantActif();
  const s = await suiviEnfant(enfant, parent.profil?.fuseau || 'Asia/Dubai');
  const n = niveauInfo(enfant.niveau);
  const d = s.derniere;
  const matieres = s.parMatiere.filter((m) => m.titre !== 'QUESTIONNER LE MONDE').slice(0, 3);
  const etapes = Array.from({ length: s.objectif }, (_, i) => i < s.leconsSemaine);

  return (
    <div className="e-tdb">
      <div>
        <div className="e-tdb-haut">
          <div>
            <p className="e-surtitre">Mon espace d'apprentissage</p>
            <h1>Bonjour {enfant.prenom} ! <span aria-hidden="true">👋</span></h1>
            <p className="e-sous">Prêt à apprendre aujourd'hui ?</p>
          </div>
          {n && <Link href="/ecole/programmes" className="e-pastille-niveau" style={{ background: '#EE9C86' }}><strong>{n.code}</strong><span>{n.age.replace('-', '–')}</span></Link>}
        </div>

        {d ? (
          <section className="e-reprendre">
            <p className="e-surtitre">Reprendre ma leçon</p>
            <h2>{decouperTitre(d.titre).titre}</h2>
            <p>{matiere(d.module).nom} · Leçon {d.numero}</p>
            <div className="e-reprendre-barre"><Barre pourcent={s.pourcentLecon(d)} couleur="#F0C45C" /><strong>{s.pourcentLecon(d)} %</strong></div>
            <img src="/livrets/illustration-mascottes.jpg" alt="" className="e-reprendre-image" />
            <Link href={`/ecole/lecons/${d.id}`} className="e-bouton e-bouton-clair">Continuer ma leçon <Icone nom="fleche" taille={20} /></Link>
          </section>
        ) : (
          <section className="e-reprendre">
            <p className="e-surtitre">{s.lecons.length ? 'Bravo !' : 'Programme'}</p>
            <h2>{s.lecons.length ? 'Tu as terminé toutes les leçons de ton programme.' : `Le programme ${enfant.niveau ?? ''} arrive bientôt.`}</h2>
            <Link href="/ecole/programmes" className="e-bouton e-bouton-clair">Voir les programmes <Icone nom="fleche" taille={20} /></Link>
          </section>
        )}

        <h2 className="e-titre-section">Mes matières</h2>
        <div className="e-matieres">
          {matieres.map((m) => <CarteMatiere key={m.id} m={m} href={`/ecole/lecons?matiere=${m.id}`} />)}
        </div>

        <div className="e-stats">
          <div className="e-carte e-stat"><Icone nom="cercleCoche" taille={34} style={{ color: '#2E8A6B' }} /><strong>{s.totalTerminees}</strong><span>Leçons terminées</span></div>
          <div className="e-carte e-stat"><Icone nom="trophee" taille={34} style={{ color: '#D9A320' }} /><strong>{s.reussites}</strong><span>Réussites obtenues</span></div>
          <Link href="/ecole/progression" className="e-carte e-stat e-stat-progression">
            <h3><span style={{ display: 'flex', gap: 12, alignItems: 'center' }}><Icone nom="barres" taille={30} style={{ color: '#2E8A6B' }} />Ma progression</span><Icone nom="chevron" className="e-chevron" /></h3>
            <Barre pourcent={s.pourcentGeneral} style={{ marginTop: 18 }} />
            <span>{s.pourcentGeneral} % du programme terminé</span>
          </Link>
        </div>
      </div>

      <aside className="e-colonne">
        <div className="e-illustration"><img src="/livrets/illustration-mascottes.jpg" alt="Les mascottes de Maîtresse Sassou" /></div>
        <section className="e-annee">
          <h2><Icone nom="calendrier" taille={30} style={{ color: '#2E8A6B' }} />Mon année de {enfant.niveau}</h2>
          <div className="e-annee-liste">
            {s.parMatiere.map((m) => (
              <Link key={m.id} href={`/ecole/lecons?matiere=${m.id}`}>
                <span className="e-rond">{m.pourcent === 100 ? <Icone nom="coche" taille={18} /> : <Icone nom="cercle" taille={18} />}</span>
                <div><strong>{m.nom}</strong><small>{m.terminees} / {m.total} leçons</small></div>
                <Icone nom="chevron" className="e-chevron" />
              </Link>
            ))}
          </div>
        </section>
        <section className="e-objectif">
          <div className="e-objectif-haut">
            <span className="e-medaille"><Icone nom="etoile" taille={26} /></span>
            <div><h3>Mon objectif</h3><p>Terminer {s.objectif} leçon{s.objectif > 1 ? 's' : ''} cette semaine !</p></div>
          </div>
          <div className="e-objectif-etapes" aria-label={`${Math.min(s.leconsSemaine, s.objectif)} sur ${s.objectif}`}>
            {etapes.map((fait, i) => (
              <span key={i} style={{ display: 'contents' }}>
                {i > 0 && <span className={`trait ${fait ? 'fait' : ''}`} />}
                <span className={`point ${fait ? 'fait' : ''}`}>{fait && <Icone nom="coche" taille={18} epaisseur={3} />}</span>
              </span>
            ))}
            <span className="trait" /><span style={{ color: '#E05A44' }}><Icone nom="drapeau" taille={32} /></span>
          </div>
        </section>
      </aside>
    </div>
  );
}
