// Bloc d'avis façon Trustpilot : étoiles vertes, pays, titre, texte, auteur, lien vers l'avis.
const AVIS_TRUSTPILOT = 'https://fr.trustpilot.com/review/maitresse-sassou.com';
function Etoiles({ note = 5, vide = false, couleur }) {
  return (
    <div className="tp-etoiles" role="img" aria-label={vide ? 'Note à venir' : `${note} étoiles sur 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} aria-hidden="true" style={{ background: !vide && i < note ? couleur : '#dcdce6' }}>★</span>
      ))}
    </div>
  );
}

export default function AvisCarrousel({ avis = [] }) {
  const cartes = avis.length ? avis : [1, 2, 3].map((n) => ({ id: `vide-${n}`, vide: true }));
  return (
    <div className="tp-bloc">
      {avis.some((a) => a.lien) && <a href={AVIS_TRUSTPILOT} target="_blank" rel="noopener noreferrer" className="tp-lire-tout">Lire les avis sur Trustpilot ↗</a>}
      <div className="tp-piste" aria-label="Avis des parents (défilement automatique, s'arrête au survol)">
        <div className="tp-ruban" style={{ animationDuration: `${cartes.length * 6}s` }}>
        {[...cartes, ...cartes].map((a, i) => (
          <article key={`${a.id}-${i}`} className="tp-carte" aria-hidden={i >= cartes.length ? 'true' : undefined}>
            <div className="tp-entete">
              <Etoiles note={a.note} vide={a.vide} couleur={a.lien ? '#00b67a' : 'var(--soleil)'} />
            </div>
            {a.vide ? (
              <>
                <p className="tp-texte">Emplacement pour un témoignage authentique.</p>
                <p className="petit">Avis à intégrer</p>
              </>
            ) : (
              <>
                {a.titre && <h3>{a.titre}</h3>}
                <blockquote className="tp-texte">{a.texte}</blockquote>
                <p className="tp-auteur">{a.auteur}</p>
                {a.lien && <a href={a.lien} target="_blank" rel="noopener noreferrer" className="tp-lien">Lire l'avis sur Trustpilot ↗</a>}
              </>
            )}
          </article>
        ))}
        </div>
      </div>
    </div>
  );
}
