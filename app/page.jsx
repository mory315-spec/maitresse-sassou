import Link from 'next/link';
import { NIVEAUX } from '@/lib/niveaux';
import { CONTACT } from '@/lib/contact';
import TrustpilotAvis from '@/components/TrustpilotAvis';
import AvisCarrousel from '@/components/AvisCarrousel';
import { supabaseServeur } from '@/lib/supabase/server';

const expertise = [
  { titre: 'Tous les systèmes scolaires', couleur: 'var(--corail)', points: ['Écoles françaises', 'Écoles britanniques', 'Écoles bilingues et trilingues'] },
  { titre: "Chaque enfant tel qu'il est", couleur: 'var(--soleil)', points: ['Enfants à haut potentiel (HPI, HPE)', 'Enfants avec un TDAH', 'Enfants avec des troubles dys'] },
  { titre: 'Quatre matières', couleur: 'var(--vert)', points: ['Français', 'Anglais', 'Arabe', 'Mathématiques'] },
];

const Ic = ({ children }) => <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>;
const ACCOMPAGNEMENTS = [
  { id: 'ecriture', titre: "Apprentissage de l'écriture", texte: "Pour l'enfant qui n'a pas encore appris à écrire ou qui a des difficultés, en cursive ou en script.", fond: '#F0876A', couleurIcone: '#fff', pastille: '#FBE0D6', textePastille: '#8A3B2F', icone: <Ic><path d="M11 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-6" /><path d="M18.4 2.6a2 2 0 0 1 2.9 2.9L12 14.8 8 16l1.2-4z" /></Ic> },
  { id: 'lecture', titre: 'Apprentissage de la lecture', texte: "Pour l'enfant qui n'a pas encore appris à lire ou qui a des difficultés, avec la méthode Apili.", fond: '#F5C64E', couleurIcone: '#fff', pastille: '#FCF0CC', textePastille: '#7A5A12', icone: <Ic><path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z" /><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z" /></Ic> },
  { id: 'soutien', titre: 'Soutien scolaire', texte: "Pour les élèves du CP au CM2, en lien avec ce qu'ils travaillent en classe.", fond: '#8ED3B0', couleurIcone: '#fff', pastille: '#DDF1E6', textePastille: '#1F6E55', icone: <Ic><path d="M22 10 12 5 2 10l10 5 10-5z" /><path d="M6 12v5c3 2 9 2 12 0v-5" /></Ic> },
  { id: 'anglais', titre: 'Apprendre à lire en anglais', texte: "Pour l'enfant qui débute en lecture en anglais ou qui veut se renforcer.", fond: '#2F7D6D', couleurIcone: '#fff', pastille: '#DDEDE5', textePastille: '#1F5D50', icone: <Ic><path d="M3 14v-2a9 9 0 0 1 18 0v2" /><path d="M21 15a2 2 0 0 1-2 2h-1v-6h1a2 2 0 0 1 2 2z" /><path d="M3 15a2 2 0 0 0 2 2h1v-6H5a2 2 0 0 0-2 2z" /><path d="M18 17v1a3 3 0 0 1-3 3h-2" /></Ic> },
];

const faq = [
  { question: 'Comment se déroule un cours en ligne ?', reponse: "Le cours dure 45 minutes, en direct sur Zoom, en tête-à-tête avec ton enfant. Tu reçois le lien de connexion par e-mail avant la séance." },
  { question: 'Mon enfant est dans une école britannique, est-ce adapté ?', reponse: "Oui. J'accompagne les enfants scolarisés dans les écoles françaises, britanniques, bilingues et trilingues, et j'adapte le travail à ce qu'ils font en classe." },
  { question: 'Quel matériel faut-il prévoir ?', reponse: "Un ordinateur ou une tablette avec une caméra et un micro, une connexion internet, et de quoi écrire : un cahier, un crayon et une gomme." },
  { question: 'Comment suivre les progrès de mon enfant ?', reponse: "Après chaque séance, je te fais un court bilan et je te conseille des exercices pour la semaine. Dans les programmes, ton enfant voit les étapes qu'il a terminées." },
  { question: 'Est-il possible de déplacer une séance ?', reponse: "Oui. Préviens-moi le plus tôt possible par WhatsApp ou par e-mail, et nous choisissons ensemble un autre créneau." },
  { question: 'Comment fonctionnent les programmes et les livrets ?', reponse: "Les programmes se suivent en ligne : ton enfant lit une leçon, puis fait un petit quiz pour passer à l'étape suivante. Les livrets sont des PDF illustrés à imprimer, avec les exercices et les corrigés." },
];

export default async function Accueil() {
  const supabase = await supabaseServeur();
  const { data: progs } = await supabase.from('programmes').select('id, niveau').eq('publie', true);
  const idNiveau = Object.fromEntries((progs ?? []).map((p) => [p.niveau, p.id]));
  const { data, count } = await supabase.from('temoignages').select('id, auteur, texte, note, titre, pays, lien', { count: 'exact' })
    .eq('visible', true).order('ordre').limit(15);
  const avis = data ?? [];
  const nbAvis = count ?? avis.length;
  return (
    <main style={{ position: 'relative', overflow: 'hidden' }}>
      <div aria-hidden="true" className="rond" style={{ top: -220, left: -140, width: 420, height: 420, background: 'var(--jaune)' }} />
      <div aria-hidden="true" className="rond" style={{ top: 520, right: -160, width: 360, height: 360, background: 'var(--corail)' }} />
      <div aria-hidden="true" className="rond" style={{ top: 280, left: '46%', width: 120, height: 120, background: 'var(--menthe)' }} />

      {/* Héros */}
      <section className="conteneur" style={{ position: 'relative', padding: '64px 32px 96px', display: 'flex', flexWrap: 'wrap', gap: 56, alignItems: 'center' }}>
        <div style={{ flex: '999 1 480px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 24 }}>
          <p className="surtitre">LA MAÎTRESSE DES ENFANTS DU MONDE</p>
          <h1 style={{ fontSize: 'clamp(36px, 5vw, 52px)' }}>Où qu'il vive dans le monde, ton enfant peut <strong>réussir à l'école</strong>.</h1>
          <p style={{ fontSize: 19, maxWidth: 560 }}>Des cours particuliers en ligne de français, d'anglais, d'arabe et de mathématiques, des livrets d'apprentissage et des programmes du CP au CM2, quel que soit le système scolaire de ton enfant.</p>
          <div className="heros-boutons">
            <Link href="/appel-decouverte" className="bouton">Réserver un appel gratuit (15 min)</Link>
            <Link href="/sassouschool" className="bouton bouton-contour">Découvrir SassouSchool</Link>
            <Link href="/boutique" className="lien-fleche">Voir les livrets →</Link>
          </div>
        </div>
        <div style={{ flex: '1 1 320px', display: 'flex', justifyContent: 'center' }}>
          <div style={{ width: 400, maxWidth: '100%', aspectRatio: '4 / 5', borderRadius: '200px 200px 24px 24px', overflow: 'hidden' }}>
            <img src="/sassou.jpg" alt="Maîtresse Sassou travaillant sur son ordinateur" style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover', transform: 'scale(1.03)' }} />
          </div>
        </div>
      </section>

      {/* SassouSchool */}
      <section className="conteneur" style={{ paddingBottom: 72 }}>
        <div className="bloc-ecole">
          <div className="bloc-ecole-texte">
            <p className="bloc-ecole-surtitre">L'école en ligne</p>
            <h2>SassouSchool</h2>
            <p className="bloc-ecole-intro">Tout un univers pour apprendre, s'entraîner et progresser du CP au CM2.</p>
            <ul className="bloc-ecole-atouts">
              <li><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true"><path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z" /><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z" /></svg>Leçons</li>
              <li><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true"><path d="M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z" /></svg>Exercices</li>
              <li><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="3" y="13" width="4.5" height="8" rx="1" /><rect x="9.75" y="8" width="4.5" height="13" rx="1" /><rect x="16.5" y="3" width="4.5" height="18" rx="1" /></svg>Suivi scolaire</li>
            </ul>
            <div className="bloc-ecole-niveaux">
              {[['CP', '#F6CDBF'], ['CE1', '#F7DF96'], ['CE2', '#CFE6DA'], ['CM1', '#F6CDBF'], ['CM2', '#CFE6DA']].map(([n, c]) => <Link key={n} href="/sassouschool" style={{ background: c }}>{n}</Link>)}
            </div>
            <Link href="/ecole" className="bouton bloc-ecole-bouton">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true"><path d="M22 10 12 5 2 10l10 5 10-5z" /><path d="M6 12v5c3 2 9 2 12 0v-5" /></svg>
              Entrer dans SassouSchool
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg>
            </Link>
            <Link href="/connexion?suite=/ecole" className="bloc-ecole-connexion">Déjà inscrit ? Se connecter</Link>
          </div>
          <img src="/sassouschool-mascottes.jpg" alt="Le renard et la chouette, mascottes de SassouSchool, lisent un livre" className="bloc-ecole-image" width="500" height="290" />
        </div>
      </section>

      {/* À propos */}
      <section id="apropos" className="conteneur section" style={{ position: 'relative', display: 'flex', flexWrap: 'wrap', gap: 56, alignItems: 'center' }}>
        <div style={{ flex: '1 1 300px', display: 'flex', justifyContent: 'center' }}>
          <img src="/sassou-classe-ia.jpg" alt="Une enseignante accompagne des élèves en classe" loading="lazy" style={{ display: 'block', width: 360, maxWidth: '100%', aspectRatio: '1 / 1', objectFit: 'cover', borderRadius: '50%' }} />
        </div>
        <div style={{ flex: '999 1 480px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 20 }}>
          <h2 style={{ fontSize: 36 }}>Moi, c'est <strong>Maîtresse Sassou</strong>.</h2>
          <p style={{ fontSize: 18 }}>Je suis enseignante, spécialisée dans la scolarité des enfants français expatriés en milieu international, et je suis moi-même maman expatriée depuis plusieurs années.</p>
          <p style={{ fontSize: 18 }}>Je connais bien cette réalité, parce que je vois ces situations chaque jour : entre plusieurs langues, plusieurs systèmes scolaires et plusieurs cultures, les enfants peuvent vite se sentir en difficulté.</p>
        </div>
      </section>

      {/* Avis des parents */}
      <section id="avis" className="section" style={{ position: 'relative', background: 'var(--menthe-clair)' }}>
        <div className="conteneur" style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'center', textAlign: 'center' }}>
            <h2 className="section-titre">Ils me font <strong>confiance</strong></h2>
            <p style={{ fontSize: 18, color: 'var(--titre)' }}>{avis.length ? <><strong>{(avis.reduce((t, a) => t + (a.note || 5), 0) / avis.length).toFixed(1).replace('.0', '').replace('.', ',')} / 5</strong> sur {nbAvis} avis de parents</> : 'Les témoignages des parents'}</p>
          </div>
          <TrustpilotAvis />
          <AvisCarrousel avis={avis} />
        </div>
      </section>

      {/* Programmes du CP au CM2 */}
      <section id="programmes" className="conteneur" style={{ position: 'relative', paddingTop: 96, paddingBottom: 96, display: 'flex', flexDirection: 'column', gap: 32 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center', textAlign: 'center' }}>
          <h2 className="section-titre">Mes <strong>programmes</strong>, du CP au CM2</h2>
          <p style={{ fontSize: 18, maxWidth: 680 }}>Ton enfant suit le programme de sa classe, à son rythme : une leçon à lire, puis un petit quiz pour valider chaque étape et débloquer la suivante.</p>
        </div>
        <div className="grille" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))' }}>
          {NIVEAUX.map((n) => (
            <Link key={n.code} href={idNiveau[n.code] ? `/programmes/${idNiveau[n.code]}` : '/programmes'} className="carte carte-lien" style={{ padding: 0, overflow: 'hidden', gap: 0 }}>
              <div style={{ background: n.fond, color: n.texte, padding: '24px 20px' }}>
                <p style={{ fontSize: 40, fontWeight: 800, lineHeight: 1 }}>{n.code}</p>
                <p style={{ fontSize: 14, fontWeight: 700 }}>{n.age}</p>
              </div>
              <div style={{ padding: '18px 20px 22px', display: 'flex', flexDirection: 'column', gap: 10, flexGrow: 1 }}>
                <p>{n.description}</p>
                <span style={{ marginTop: 'auto', fontWeight: 700, color: 'var(--vert)' }}>Voir le programme →</span>
              </div>
            </Link>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <Link href="/programmes" className="bouton">Découvrir tous les programmes</Link>
        </div>
      </section>


      {/* Accompagnements */}
      <section id="services" className="accomp">
        <div className="conteneur">
          <p className="accomp-surtitre">Nos accompagnements</p>
          <h2 className="accomp-titre">Un accompagnement complet pour la <span>réussite</span> de ton enfant</h2>
          <p className="accomp-intro">Cours particuliers, apprentissage de la lecture et de l'écriture, soutien scolaire et anglais : des solutions adaptées à chaque besoin, du CP au CM2.</p>
          <div className="accomp-grille">
            {ACCOMPAGNEMENTS.map((x) => (
              <article key={x.id} className="accomp-carte">
                <img src={`/accompagnements/${x.id}.jpg`} alt="" width="314" height="196" />
                <div className="accomp-tete">
                  <span className="accomp-icone" style={{ background: x.fond, color: x.couleurIcone }}>{x.icone}</span>
                  <h3>{x.titre}</h3>
                </div>
                <p>{x.texte}</p>
                <span className="accomp-pastille" style={{ background: x.pastille, color: x.textePastille }}>Cours particulier en ligne</span>
                <Link href="/appel-decouverte" className="accomp-bouton">Demander un appel gratuit (15 min) →</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Pourquoi choisir */}
      <section id="pourquoi" className="section" style={{ position: 'relative', background: 'var(--menthe-clair)' }}>
        <div className="conteneur" style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'center', textAlign: 'center' }}>
            <h2 className="section-titre">Pourquoi choisir <strong>mon accompagnement</strong> ?</h2>
            <p style={{ fontSize: 18, color: 'var(--titre)' }}>Une expertise dédiée aux enfants expatriés.</p>
          </div>
          <div className="grille">
            {expertise.map((e) => (
              <div key={e.titre} className="carte" style={{ borderTop: `8px solid ${e.couleur}` }}>
                <h3>{e.titre}</h3>
                <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 1.8 }}>{e.points.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Livrets */}
      <section id="livrets" className="section" style={{ position: 'relative', background: 'var(--peche)' }}>
        <div className="conteneur livrets-accueil">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'flex-start' }}>
            <h2 style={{ fontSize: 36 }}>Des <strong>livrets d'apprentissage</strong> pour progresser</h2>
            <p style={{ fontSize: 18 }}>Des livrets pédagogiques du CP au CE2, à retrouver dans la boutique. Le CM1 et le CM2 arrivent bientôt.</p>
            <Link href="/boutique" className="bouton">Voir les livrets</Link>
          </div>
          <Link href="/boutique" className="carte livrets-accueil-carte" aria-label="Voir les livrets dans la boutique">
            <div className="livrets-accueil-couvertures">
              {['francais-1', 'maths-1', 'anglais'].map((m) => (
                <img key={m} src={`/livrets/couverture-cp-${m}.jpg`} alt="" width="683" height="1000" loading="lazy" />
              ))}
            </div>
            <h3>Les livrets de Maîtresse Sassou</h3>
            <p className="petit">Français, mathématiques et anglais, à imprimer à la maison.</p>
          </Link>
        </div>
      </section>

      {/* Offres */}
      <section id="offres" className="conteneur section" style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 36 }}>
        <h2 className="section-titre">Un accompagnement <strong>adapté à ton enfant</strong></h2>
        <div className="grille offres-accueil">
          <div className="carte" style={{ borderTop: '8px solid var(--menthe)' }}>
            <h3>Appel découverte</h3>
            <p className="offre-prix">Gratuit</p>
            <p>15 minutes pour échanger sur les besoins de ton enfant.</p>
            <Link href="/appel-decouverte" className="bouton" style={{ marginTop: 'auto', alignSelf: 'flex-start' }}>Réserver un appel gratuit</Link>
          </div>
          <div className="carte" style={{ borderTop: '8px solid var(--soleil)' }}>
            <h3>Cours particulier en ligne</h3>
            <p className="offre-prix" style={{ fontSize: 24 }}>Sur mesure</p>
            <p>45 minutes de cours individuel en ligne. Le tarif est défini ensemble au téléphone, selon les besoins de ton enfant et le nombre de séances.</p>
            <Link href="/appel-decouverte" className="bouton bouton-contour" style={{ marginTop: 'auto', alignSelf: 'flex-start' }}>Réserver l'appel gratuit</Link>
          </div>
        </div>
      </section>

      {/* Questions fréquentes */}
      <section id="faq" className="section" style={{ position: 'relative', background: 'var(--menthe-clair)' }}>
        <div className="conteneur" style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
          <h2 className="section-titre">Tes <strong>questions fréquentes</strong></h2>
          <div className="faq-accueil">
            {faq.map((q) => (
              <details key={q.question} className="carte faq-question">
                <summary>{q.question}</summary>
                <p>{q.reponse}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="section" style={{ position: 'relative', background: 'var(--jaune)' }}>
        <div className="conteneur" style={{ maxWidth: 760, display: 'flex', flexDirection: 'column', gap: 20, alignItems: 'center', textAlign: 'center' }}>
          <h2 style={{ fontSize: 32 }}>Dans quel <strong>pays</strong> vis-tu, et quel est le plus grand <strong>défi</strong> scolaire de ton enfant ?</h2>
          <p style={{ fontSize: 18, color: 'var(--titre)' }}>Écris-moi : je te réponds personnellement et je te dis comment je peux t'aider.</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, justifyContent: 'center' }}>
            <a href={CONTACT.whatsapp} className="bouton">Écrire sur WhatsApp</a>
            <a href={`mailto:${CONTACT.email}`} className="bouton bouton-contour" style={{ borderColor: 'var(--titre)', color: 'var(--titre)' }}>{CONTACT.email}</a>
            <Link href="/contact" className="bouton bouton-contour" style={{ borderColor: 'var(--titre)', color: 'var(--titre)' }}>Formulaire de contact</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
