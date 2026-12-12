import Link from 'next/link';

export const metadata = {
  title: 'À propos',
  description: "Maîtresse Sassou, enseignante spécialisée dans la scolarité des enfants français expatriés, et maman expatriée.",
};

const accompagne = [
  { titre: 'Tous les systèmes scolaires', couleur: 'var(--corail)', points: ['Écoles françaises', 'Écoles britanniques', 'Écoles bilingues et trilingues'] },
  { titre: "Chaque enfant tel qu'il est", couleur: 'var(--soleil)', points: ['Enfants à haut potentiel (HPI, HPE)', 'Enfants avec un TDAH', 'Enfants avec des troubles dys'] },
  { titre: 'Quatre matières', couleur: 'var(--vert)', points: ['Français', 'Anglais', 'Arabe', 'Mathématiques'] },
];

const facon = [
  { titre: 'Un cours en tête-à-tête', texte: "Chaque séance dure 45 minutes, en direct sur Zoom, seule avec ton enfant. Il a toute mon attention et ose poser ses questions." },
  { titre: 'Un travail lié à sa classe', texte: "Je pars de ce que ton enfant travaille à l'école, quel que soit son système scolaire, pour l'aider là où il en a besoin." },
  { titre: 'Un suivi avec toi', texte: "Après chaque séance, je te fais un court bilan et je te conseille des exercices pour la semaine." },
];

export default function APropos() {
  return (
    <main>
      <section className="conteneur section" style={{ display: 'flex', flexWrap: 'wrap', gap: 56, alignItems: 'center' }}>
        <div style={{ flex: '1 1 300px', display: 'flex', justifyContent: 'center' }}>
          <img src="/sassou-classe-ia.jpg" alt="Une enseignante accompagne des élèves en classe" style={{ display: 'block', width: 380, maxWidth: '100%', aspectRatio: '1 / 1', objectFit: 'cover', borderRadius: '50%' }} />
        </div>
        <div style={{ flex: '999 1 480px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 20 }}>
          <p className="surtitre">À PROPOS</p>
          <h1 style={{ fontSize: 'clamp(32px, 5vw, 48px)' }}>Moi, c'est <strong>Maîtresse Sassou</strong>.</h1>
          <p style={{ fontSize: 18 }}>Je suis enseignante, spécialisée dans la scolarité des enfants français expatriés en milieu international, et je suis moi-même maman expatriée depuis plusieurs années.</p>
          <p style={{ fontSize: 18 }}>Je connais bien cette réalité, parce que je vois ces situations chaque jour : entre plusieurs langues, plusieurs systèmes scolaires et plusieurs cultures, les enfants peuvent vite se sentir en difficulté.</p>
          <p style={{ fontSize: 18 }}>Mon objectif est simple : que ton enfant reprenne confiance en lui et réussisse à l'école, où qu'il vive dans le monde.</p>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--menthe-clair)' }}>
        <div className="conteneur" style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          <h2 className="section-titre">Ma façon <strong>d'enseigner</strong></h2>
          <div className="grille">
            {facon.map((f) => <div key={f.titre} className="carte"><h3>{f.titre}</h3><p>{f.texte}</p></div>)}
          </div>
        </div>
      </section>

      <section className="conteneur section" style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
        <h2 className="section-titre">Les enfants que <strong>j'accompagne</strong></h2>
        <div className="grille">
          {accompagne.map((e) => (
            <div key={e.titre} className="carte" style={{ borderTop: `8px solid ${e.couleur}` }}>
              <h3>{e.titre}</h3>
              <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 1.8 }}>{e.points.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      <section className="section" style={{ background: 'var(--peche)' }}>
        <div className="conteneur" style={{ display: 'flex', flexDirection: 'column', gap: 18, alignItems: 'center', textAlign: 'center' }}>
          <h2 className="section-titre">Faisons <strong>connaissance</strong></h2>
          <p style={{ fontSize: 18, maxWidth: 620 }}>Parle-moi de ton enfant lors d'un appel gratuit de 15 minutes. Tu peux aussi suivre mon quotidien de maîtresse sur Instagram.</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center' }}>
            <Link href="/appel-decouverte" className="bouton">Réserver un appel gratuit</Link>
            <Link href="/services" className="bouton bouton-contour">Voir mes services</Link>
            <a href="https://www.instagram.com/maitressesassou/" target="_blank" rel="noopener noreferrer" className="bouton bouton-contour">Instagram ↗</a>
          </div>
        </div>
      </section>
    </main>
  );
}
