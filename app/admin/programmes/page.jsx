import Link from 'next/link';
import { redirect } from 'next/navigation';
import { utilisateurConnecte } from '@/lib/supabase/server';
import { supabaseAdmin } from '@/lib/supabase/admin';
import AdminMenu from '@/components/AdminMenu';
import BoutonConfirme from '@/components/BoutonConfirme';
import {
  creerProgramme, majProgramme, creerModule, majModule, creerLecon, majLecon,
  supprimer, deplacer, donnerAcces, retirerAcces,
} from './actions';

export const metadata = { title: 'Back-office · Programmes' };

function Fleches({ table, id, programmeId }) {
  return (
    <span className="fleches">
      {['haut', 'bas'].map((sens) => (
        <form key={sens} action={deplacer}>
          <input type="hidden" name="table" value={table} />
          <input type="hidden" name="id" value={id} />
          <input type="hidden" name="programme_id" value={programmeId} />
          <input type="hidden" name="sens" value={sens} />
          <button className="lien" aria-label={sens === 'haut' ? 'Monter' : 'Descendre'}>{sens === 'haut' ? '↑' : '↓'}</button>
        </form>
      ))}
    </span>
  );
}

function Supprimer({ table, id, programmeId, libelle }) {
  return (
    <form action={supprimer}>
      <input type="hidden" name="table" value={table} />
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="programme_id" value={programmeId} />
      <BoutonConfirme className="lien" style={{ color: 'var(--brique)' }} message={`${libelle} ? C'est définitif.`}>{libelle}</BoutonConfirme>
    </form>
  );
}

export default async function AdminProgrammes({ searchParams }) {
  const moi = await utilisateurConnecte();
  if (!moi) redirect('/connexion?suite=/admin/programmes');
  if (moi.profil?.role !== 'admin') redirect('/espace');
  const { p } = await searchParams;
  const base = supabaseAdmin();

  const { data: programmes } = await base.from('programmes').select('id, niveau, titre, publie').order('niveau').order('cree_le');
  const choisi = p ? (await base.from('programmes')
    .select('*, modules(id, titre, ordre, lecons(id, titre, ordre, video_url, texte, ressources, quiz))')
    .eq('id', p).single()).data : null;
  const acces = choisi ? (await base.from('acces_programmes').select('enfant_id, enfants(prenom, niveau, email_parent, profils(email))').eq('programme_id', choisi.id)).data : [];
  const { data: tousEnfants } = choisi ? await base.from('enfants').select('id, prenom, niveau').order('prenom') : { data: [] };
  const etapesIds = choisi ? choisi.modules.flatMap((m) => m.lecons.map((l) => l.id)) : [];
  const { data: progres } = etapesIds.length ? await base.from('progression').select('enfant_id').in('lecon_id', etapesIds) : { data: [] };
  const nbValidees = (enfantId) => (progres ?? []).filter((x) => x.enfant_id === enfantId).length;
  const sansAcces = (tousEnfants ?? []).filter((e) => !(acces ?? []).some((a) => a.enfant_id === e.id));
  const modules = choisi ? [...choisi.modules].sort((a, b) => a.ordre - b.ordre) : [];

  return (
    <main className="conteneur espace" style={{ paddingTop: 0 }}>
      <AdminMenu actif="/admin/programmes" />
      <div className="planning">
        <aside className="carte" style={{ flex: '1 1 240px', maxWidth: 300 }}>
          <h2 style={{ fontSize: 18 }}>Mes programmes</h2>
          {programmes?.map((x) => (
            <Link key={x.id} href={`/admin/programmes?p=${x.id}`} style={{ fontWeight: x.id === p ? 800 : 400 }}>
              {x.titre}{x.publie ? '' : ' (brouillon)'}
            </Link>
          ))}
          <form action={creerProgramme} className="formulaire">
            <label htmlFor="np">Nouveau programme</label>
            <input id="np" name="titre" placeholder="Titre" required />
            <button className="bouton bouton-contour">Créer</button>
          </form>
        </aside>

        <section style={{ flex: '999 1 600px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 24 }}>
          {!choisi && <p className="encart">Choisis un programme à gauche, ou crées-en un.</p>}
          {choisi && (
            <>
              <form action={majProgramme} className="carte formulaire">
                <input type="hidden" name="id" value={choisi.id} />
                <label htmlFor="pt">Titre du programme</label>
                <input id="pt" name="titre" defaultValue={choisi.titre} required />
                <label htmlFor="pn">Niveau</label>
                <select id="pn" name="niveau" defaultValue={choisi.niveau ?? ''}>
                  <option value="">Aucun</option>
                  {['CP', 'CE1', 'CE2', 'CM1', 'CM2'].map((n) => <option key={n} value={n}>{n}</option>)}
                </select>
                <label htmlFor="pd">Présentation</label>
                <textarea id="pd" name="description" rows={3} defaultValue={choisi.description ?? ''} />
                <label className="case"><input type="checkbox" name="publie" defaultChecked={choisi.publie} /> Visible sur la page Programmes</label>
                <div className="planning-actions">
                  <button className="bouton">Enregistrer</button>
                  <Link href={`/programmes/${choisi.id}`} className="bouton bouton-contour">Aperçu du parcours</Link>
                </div>
              </form>

              {modules.map((m) => {
                const lecons = [...m.lecons].sort((a, b) => a.ordre - b.ordre);
                return (
                  <div key={m.id} className="carte">
                    <div className="ligne-admin">
                      <form action={majModule} className="formulaire-ligne" style={{ flexGrow: 1 }}>
                        <input type="hidden" name="id" value={m.id} />
                        <input type="hidden" name="programme_id" value={choisi.id} />
                        <label style={{ flexGrow: 1 }}>Module
                          <input name="titre" defaultValue={m.titre} required />
                        </label>
                        <button className="bouton bouton-contour">OK</button>
                      </form>
                      <Fleches table="modules" id={m.id} programmeId={choisi.id} />
                      <Supprimer table="modules" id={m.id} programmeId={choisi.id} libelle="Supprimer le module" />
                    </div>

                    {lecons.map((l) => (
                      <details key={l.id} className="lecon-admin">
                        <summary>
                          <span>{l.titre}{l.video_url ? '' : ' · sans vidéo'}{l.texte ? '' : ' · sans leçon'}{l.quiz?.length ? ` · ${l.quiz.length} exercice${l.quiz.length > 1 ? 's' : ''}` : ''}</span>
                        </summary>
                        <form action={majLecon} className="formulaire">
                          <input type="hidden" name="id" value={l.id} />
                          <input type="hidden" name="programme_id" value={choisi.id} />
                          <label htmlFor={`t-${l.id}`}>Titre</label>
                          <input id={`t-${l.id}`} name="titre" defaultValue={l.titre} required />
                          <label htmlFor={`v-${l.id}`}>Vidéo de la leçon, facultative (lien Vimeo ou Bunny Stream)</label>
                          <input id={`v-${l.id}`} name="video_url" type="url" defaultValue={l.video_url ?? ''} placeholder="https://vimeo.com/123456789" />
                          <label htmlFor={`x-${l.id}`}>La leçon (ce que l'enfant lit d'abord). Mise en forme : « ## Sous-titre », « - élément de liste », « {'>'} phrase à retenir », ligne vide entre les paragraphes.</label>
                          <textarea id={`x-${l.id}`} name="texte" rows={10} defaultValue={l.texte ?? ''} />
                          <label htmlFor={`q-${l.id}`}>Exercices, un par ligne. Choix multiple : « Question ? | bonne réponse | mauvaise | mauvaise ». Réponse à écrire : « Question ? | bonne réponse ». Vide = simple bouton « J'ai terminé ».</label>
                          <textarea id={`q-${l.id}`} name="quiz" rows={4} defaultValue={(l.quiz ?? []).map((q) => [q.question, q.bonne, ...(q.mauvaises ?? [])].join(' | ')).join('\n')} placeholder="Dans « Nous chantons », quel est le verbe ? | chantons | Nous" />
                          <label htmlFor={`r-${l.id}`}>Fiches : une par ligne, « Titre | https://lien »</label>
                          <textarea id={`r-${l.id}`} name="ressources" rows={3} defaultValue={(l.ressources ?? []).map((r) => `${r.titre} | ${r.url}`).join('\n')} />
                          <button className="bouton">Enregistrer la leçon</button>
                        </form>
                        <div className="ligne-admin">
                          <Fleches table="lecons" id={l.id} programmeId={choisi.id} />
                          <Supprimer table="lecons" id={l.id} programmeId={choisi.id} libelle="Supprimer la leçon" />
                        </div>
                      </details>
                    ))}

                    <form action={creerLecon} className="formulaire-ligne">
                      <input type="hidden" name="module_id" value={m.id} />
                      <input type="hidden" name="programme_id" value={choisi.id} />
                      <label style={{ flexGrow: 1 }}>Nouvelle leçon
                        <input name="titre" placeholder="Titre de la leçon" required />
                      </label>
                      <button className="bouton bouton-contour">Ajouter</button>
                    </form>
                  </div>
                );
              })}

              <form action={creerModule} className="carte formulaire-ligne">
                <input type="hidden" name="programme_id" value={choisi.id} />
                <label style={{ flexGrow: 1 }}>Nouveau module
                  <input name="titre" placeholder="MODULE 1 · COMPRENDRE" required />
                </label>
                <button className="bouton">Ajouter le module</button>
              </form>

              <section className="carte">
                <h2 style={{ fontSize: 18 }}>Élèves inscrits</h2>
                {!acces?.length && <p className="petit">Aucun élève pour l'instant.</p>}
                {acces?.map((a) => (
                  <form key={a.enfant_id} action={retirerAcces} className="ligne-admin">
                    <input type="hidden" name="programme_id" value={choisi.id} />
                    <input type="hidden" name="enfant_id" value={a.enfant_id} />
                    <span><strong>{a.enfants?.prenom}</strong>{a.enfants?.niveau ? ` · ${a.enfants.niveau}` : ''} · {nbValidees(a.enfant_id)} / {etapesIds.length} étapes validées
                      {!a.enfants?.profils && <span className="petit"> · le parent n'a pas encore de compte</span>}</span>
                    <button className="lien" style={{ color: 'var(--brique)' }}>Retirer</button>
                  </form>
                ))}
                {sansAcces.length > 0 && (
                  <form action={donnerAcces} className="formulaire-ligne">
                    <input type="hidden" name="programme_id" value={choisi.id} />
                    <label style={{ flexGrow: 1 }}>Inscrire un élève
                      <select name="enfant_id" required defaultValue="">
                        <option value="" disabled>Choisir…</option>
                        {sansAcces.map((e) => <option key={e.id} value={e.id}>{e.prenom}{e.niveau ? ` · ${e.niveau}` : ''}</option>)}
                      </select>
                    </label>
                    <button className="bouton">Donner l'accès</button>
                  </form>
                )}
              </section>
            </>
          )}
        </section>
      </div>
    </main>
  );
}
