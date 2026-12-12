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
      <div className="tp-piste" tabIndex={0} aria-label="Faire défiler les avis">
        {cartes.map((a, i) => (
          <article key={a.id} className="tp-carte" aria-label={`${i + 1} / ${cartes.length}`}>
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
  );
}
