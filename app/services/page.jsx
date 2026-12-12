import Link from 'next/link';

export const metadata = {
  title: 'Services · Maîtresse Sassou',
  description: "Cours particuliers en ligne pour les enfants expatriés : écriture, lecture, soutien scolaire du CP au CM2 et lecture en anglais.",
};

const services = [
  {
    id: 'ecriture', titre: "Apprentissage de l'écriture", couleur: 'var(--corail)',
    intro: "Pour l'enfant qui n'a pas encore appris à écrire ou qui a des difficultés, en cursive ou en script.",
    pourQui: ["L'enfant qui commence à écrire", "L'enfant dont l'écriture est difficile à lire ou très lente", "L'enfant qui doit passer du script à la cursive, ou l'inverse"],
    contenu: ['La bonne tenue du crayon et la position', 'Le tracé des lettres, puis leurs liaisons', "La copie de mots, puis de phrases", "L'écriture de petites phrases en autonomie"],
  },
  {
    id: 'lecture', titre: 'Apprentissage de la lecture', couleur: 'var(--soleil)',
    intro: "Pour l'enfant qui n'a pas encore appris à lire ou qui a des difficultés, avec la méthode Apili.",
    pourQui: ["L'enfant qui découvre les lettres et les sons", "L'enfant qui déchiffre encore lentement", "L'enfant qui lit mais comprend mal ce qu'il lit"],
    contenu: ['Les lettres et les sons', 'Les syllabes, puis les mots', 'La lecture de phrases et de petits textes', 'La compréhension de ce qui a été lu'],
  },
  {
    id: 'soutien', titre: 'Soutien scolaire', couleur: 'var(--menthe)',
    intro: "Pour les élèves du CP au CM2, en lien avec ce qu'ils travaillent en classe.",
    pourQui: ['Les élèves du CP au CM2', "Les enfants scolarisés dans une école française, britannique, bilingue ou trilingue", "L'enfant qui a besoin de reprendre une notion ou de prendre de l'avance"],
    contenu: ['Le français : grammaire, conjugaison, orthographe et lecture', 'Les mathématiques : nombres, calcul, problèmes et géométrie', "L'aide aux devoirs et la révision des leçons", "La méthode de travail et la confiance en soi"],
  },
  {
    id: 'anglais', titre: 'Apprendre à lire en anglais', couleur: 'var(--vert)',
    intro: "Pour l'enfant qui débute en lecture en anglais ou qui veut se renforcer.",
    pourQui: ["L'enfant qui entre dans une école anglophone", "L'enfant qui parle anglais mais ne sait pas encore le lire", "L'enfant qui veut gagner en aisance"],
    contenu: ['Les sons de l\'anglais (phonics)', 'Les mots fréquents à reconnaître', 'La lecture de phrases et de petites histoires', 'Le vocabulaire du quotidien et de l\'école'],
  },
];

const deroule = [
  { titre: "L'appel découverte", texte: "On échange 15 minutes au téléphone, gratuitement. Tu me parles de ton enfant, de son école et de ses difficultés. Nous définissons ensemble le rythme des séances et le tarif." },
  { titre: 'Les séances', texte: "Chaque séance dure 45 minutes, en direct sur Zoom, en tête-à-tête avec ton enfant. Tu reçois le lien de connexion par e-mail avant la séance." },
  { titre: 'Le suivi', texte: "Après chaque séance, je te fais un court bilan et je te conseille des exercices pour la semaine." },
];

export default function Services() {
  return (
    <main>
      <section style={{ background: 'var(--menthe-clair)' }}>
        <div className="conteneur" style={{ padding: '56px 32px 64px', display: 'flex', flexDirection: 'column', gap: 18 }}>
          <p className="surtitre">MES SERVICES</p>
          <h1 style={{ fontSize: 'clamp(32px, 5vw, 48px)' }}>Des cours particuliers en ligne, <strong>adaptés à ton enfant</strong></h1>
          <p style={{ fontSize: 19, maxWidth: 680 }}>J'accompagne les enfants français expatriés en français, en anglais, en arabe et en mathématiques, quel que soit leur système scolaire. Chaque accompagnement est construit sur mesure, après un premier échange avec toi.</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            {services.map((s) => <a key={s.id} href={`#${s.id}`} className="bouton bouton-contour">{s.titre}</a>)}
          </div>
        </div>
      </section>

      <section className="conteneur section" style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
        {services.map((s) => (
          <article key={s.id} id={s.id} className="carte service-detail" style={{ borderTop: `8px solid ${s.couleur}`, scrollMarginTop: 90 }}>
            <h2 style={{ fontSize: 28 }}>{s.titre}</h2>
            <p style={{ fontSize: 18 }}>{s.intro}</p>
            <div className="service-colonnes">
              <div><h3>Pour qui ?</h3><ul>{s.pourQui.map((x) => <li key={x}>{x}</li>)}</ul></div>
              <div><h3>Ce que nous travaillons</h3><ul>{s.contenu.map((x) => <li key={x}>{x}</li>)}</ul></div>
            </div>
            <Link href="/appel-decouverte" className="bouton" style={{ alignSelf: 'flex-start' }}>Réserver un appel gratuit de 15 min</Link>
          </article>
        ))}
      </section>

      <section className="section" style={{ background: 'var(--peche)' }}>
        <div className="conteneur" style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          <h2 className="section-titre">Comment se passe <strong>l'accompagnement</strong> ?</h2>
          <div className="grille">
            {deroule.map((d, i) => (
              <div key={d.titre} className="carte">
                <p className="surtitre">ÉTAPE {i + 1}</p>
                <h3>{d.titre}</h3>
                <p>{d.texte}</p>
              </div>
            ))}
          </div>
          <div className="carte">
            <h3>Le matériel</h3>
            <p>Un ordinateur ou une tablette avec une caméra et un micro, une connexion internet, et de quoi écrire : un cahier, un crayon et une gomme.</p>
          </div>
        </div>
      </section>

      <section className="conteneur section" style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
        <h2 className="section-titre">Les <strong>tarifs</strong></h2>
        <div className="grille">
          <div className="carte" style={{ borderTop: '8px solid var(--menthe)' }}>
            <h3>Appel découverte</h3>
            <p className="offre-prix" style={{ fontSize: 24 }}>Gratuit</p>
            <p>15 minutes au téléphone pour faire connaissance et parler des besoins de ton enfant.</p>
            <Link href="/appel-decouverte" className="bouton" style={{ marginTop: 'auto', alignSelf: 'flex-start' }}>Réserver</Link>
          </div>
          <div className="carte" style={{ borderTop: '8px solid var(--soleil)' }}>
            <h3>Cours particulier en ligne</h3>
            <p className="offre-prix" style={{ fontSize: 24 }}>Sur mesure</p>
            <p>45 minutes de cours individuel en ligne. Le tarif est défini ensemble au téléphone, selon les besoins de ton enfant et le nombre de séances.</p>
            <Link href="/appel-decouverte" className="bouton bouton-contour" style={{ marginTop: 'auto', alignSelf: 'flex-start' }}>Réserver l'appel gratuit</Link>
          </div>
          <div className="carte" style={{ borderTop: '8px solid var(--corail)' }}>
            <h3>Livrets et programmes</h3>
            <p className="offre-prix" style={{ fontSize: 24 }}>Dès 9,90 €</p>
            <p>Des livrets PDF illustrés à imprimer, et des programmes en ligne du CP au CM2 à suivre en accès libre.</p>
            <div style={{ marginTop: 'auto', display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <Link href="/boutique" className="bouton bouton-contour">Les livrets</Link>
              <Link href="/programmes" className="bouton bouton-contour">Les programmes</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
