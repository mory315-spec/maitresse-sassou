import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { utilisateurConnecte } from '@/lib/supabase/server';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { lecteurVideo } from '@/lib/video';
import { chargerParcours, etapesValidees, premiereOuverte, melanger } from '@/lib/parcours';
import Etape from '@/components/Etape';
import TexteLecon from '@/lib/lecon';
import { PROGRAMMES_OUVERTS } from '@/lib/acces';
import { COMPLEMENTS_CP } from '@/lib/complements-cp';
import PresentationProgramme from '@/components/PresentationProgramme';

export default async function ParcoursEleve({ params, searchParams }) {
  const { id } = await params;
  const { lecon: leconDemandee, enfant: enfantDemande } = await searchParams;
  // Les leçons se suivent désormais dans SassouSchool (compte parent)
  if (leconDemandee) redirect(`/ecole/lecons/${leconDemandee}`);
  const moi = await utilisateurConnecte();
  if (!moi && !PROGRAMMES_OUVERTS) redirect(`/connexion?suite=/programmes/${id}`);
  const admin = moi?.profil?.role === 'admin';
  const db = supabaseAdmin();

  const parcours = await chargerParcours(id);
  if (!parcours) notFound();

  // Enfants du parent qui ont accès à ce programme
  const { data: lignes } = moi ? await db.from('acces_programmes')
    .select('enfants!inner(id, prenom, parent_id)')
    .eq('programme_id', id).eq('enfants.parent_id', moi.user.id) : { data: [] };
  const enfants = (lignes ?? []).map((l) => l.enfants).sort((a, b) => a.prenom.localeCompare(b.prenom));
  if (!admin && !enfants.length && !PROGRAMMES_OUVERTS) redirect('/programmes');
  const enfant = enfants.find((e) => e.id === enfantDemande) ?? enfants[0] ?? null;
  const apercu = !enfant; // l'enseignante sans enfant : tout est ouvert, sans validation

  const { etapes, modules } = parcours;
  if (!etapes.length) return <main className="conteneur espace"><h1>{parcours.titre}</h1><p>Les étapes arrivent bientôt.</p></main>;

  // Sans étape demandée : page de présentation du programme
  if (!leconDemandee && !enfantDemande) {
    const v = enfant ? await etapesValidees(enfant.id) : new Set();
    const suite = etapes[enfant ? premiereOuverte(etapes, v) : 0];
    return <PresentationProgramme parcours={parcours} lienDebut={`/ecole/lecons/${suite.id}`} />;
  }

  const validees = enfant ? await etapesValidees(enfant.id) : new Set();
  const ouverte = apercu ? etapes.length - 1 : premiereOuverte(etapes, validees);
  let index = etapes.findIndex((e) => e.id === leconDemandee);
  if (index === -1) index = apercu ? 0 : ouverte;
  if (index > ouverte) index = ouverte; // pas de saut vers une étape verrouillée
  const courante = etapes[index];

  const { data: detail } = await db.from('lecons').select('texte, video_url, ressources, quiz').eq('id', courante.id).single();
  const exercices = (detail?.quiz ?? []).map((q, i) => ({
    question: q.question,
    choix: q.mauvaises?.length ? melanger([q.bonne, ...q.mauvaises], `${courante.id}-${i}`) : null,
  }));
  const lecteur = lecteurVideo(detail?.video_url);
  const pct = Math.round((validees.size * 100) / etapes.length);
  const lien = (e) => `/programmes/${id}?lecon=${e.id}${enfant ? `&enfant=${enfant.id}` : ''}`;

  return (
    <div className="lecteur">
      <div className="lecteur-barre">
        <Link href={`/programmes/${id}`}>← Présentation</Link>
        <strong style={{ color: 'var(--titre)' }}>{parcours.titre}</strong>
        {enfants.length > 1 ? (
          <nav aria-label="Choisir l'élève" className="choix-enfant">
            {enfants.map((e) => (
              <Link key={e.id} href={`/programmes/${id}?enfant=${e.id}`} className={e.id === enfant?.id ? 'actif' : ''}>{e.prenom}</Link>
            ))}
          </nav>
        ) : enfant ? (
          <span className="choix-enfant"><a className="actif" aria-current="true">Élève : {enfant.prenom}</a></span>
        ) : <span className="petit">{admin ? 'Aperçu enseignante' : 'Accès libre'}</span>}
        {!apercu && (
          <span className="petit lecteur-progres">
            <strong>{validees.size}</strong> étapes validées sur {etapes.length}
            <span className="jauge" aria-hidden="true"><span style={{ width: `${pct}%` }} /></span>
          </span>
        )}
      </div>

      <div className="lecteur-corps">
        <nav aria-label="Étapes du programme" className="lecteur-menu">
          {modules.map((m) => (
            <div key={m.id} className="lecteur-module">
              <h2>{m.titre}</h2>
              {m.lecons.map((l) => {
                const i = etapes.findIndex((e) => e.id === l.id);
                const faite = validees.has(l.id);
                const ouverteIci = i <= ouverte;
                const pastille = <span className={`pastille ${faite ? 'faite' : ouverteIci ? 'ouverte' : ''}`} aria-hidden="true">{faite ? '✓' : ouverteIci ? i + 1 : <Cadenas />}</span>;
                return ouverteIci ? (
                  <Link key={l.id} href={lien(l)} className={`lecteur-lecon ${l.id === courante.id ? 'active' : ''}`} aria-current={l.id === courante.id ? 'page' : undefined}>
                    {pastille}{l.titre}{faite && <span className="sr-only"> (validée)</span>}
                  </Link>
                ) : (
                  <span key={l.id} className="lecteur-lecon verrouillee" aria-disabled="true">
                    {pastille}{l.titre}<span className="sr-only"> (verrouillée)</span>
                  </span>
                );
              })}
            </div>
          ))}
        </nav>

        <main className="lecteur-contenu">
          <div>
            <p className="surtitre">{courante.module} · ÉTAPE {index + 1} SUR {etapes.length}</p>
            <h1 style={{ fontSize: 30 }}>{courante.titre}</h1>
          </div>
          <Etape
            key={`${courante.id}-${enfant?.id ?? 'apercu'}`}
            programmeId={id}
            enfantId={enfant?.id}
            leconId={courante.id}
            exercices={exercices}
            dejaValidee={validees.has(courante.id)}
            apercu={apercu}
            libre={apercu && !admin}
            lienSuivante={index < etapes.length - 1 ? lien(etapes[index + 1]) : null}
          >
            <h2 style={{ fontSize: 22 }}>La leçon</h2>
            {detail?.texte ? <TexteLecon texte={detail.texte} /> : <p>La leçon de cette étape arrive bientôt.</p>}
            {parcours.niveau === 'CP' && COMPLEMENTS_CP[courante.titre] && (
              <section className="complement-lecon" aria-label="Exemple et entraînement guidé">
                <h3>Je comprends, puis j’essaie</h3>
                {COMPLEMENTS_CP[courante.titre].map((paragraphe, i) => <p key={i}>{paragraphe}</p>)}
              </section>
            )}
            {lecteur && (
              <div className="lecteur-video">
                <iframe src={lecteur} title={`Vidéo : ${courante.titre}`} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
              </div>
            )}
            {detail?.ressources?.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <h3 className="lecon-sous-titre">Fiches à télécharger</h3>
                {detail.ressources.map((r) => <a key={r.url} href={r.url} target="_blank" rel="noreferrer" style={{ fontWeight: 700 }}>{r.titre}</a>)}
              </div>
            )}
          </Etape>
          <div className="planning-actions">
            {index > 0 && <Link href={lien(etapes[index - 1])} className="bouton bouton-contour">← Étape précédente</Link>}
          </div>
        </main>
      </div>
    </div>
  );
}

function Cadenas() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#9AA0AE" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
      <rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  );
}
