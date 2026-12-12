// Bloc d'avis façon Trustpilot : étoiles vertes, pays, titre, texte, auteur, lien vers l'avis.
const AVIS_TRUSTPILOT = 'https://fr.trustpilot.com/review/maitresse-sassou.com';
const DRAPEAUX = {
  France: 'FR', Belgique: 'BE', Suisse: 'CH', Luxembourg: 'LU', Canada: 'CA', Italie: 'IT', Espagne: 'ES', Portugal: 'PT',
  'Royaume-Uni': 'GB', Allemagne: 'DE', 'Pays-Bas': 'NL', Maroc: 'MA', Algérie: 'DZ', Tunisie: 'TN', Sénégal: 'SN',
  'Émirats arabes unis': 'AE', Qatar: 'QA', 'Arabie saoudite': 'SA', Koweït: 'KW', Bahreïn: 'BH', Oman: 'OM',
  'États-Unis': 'US', Singapour: 'SG', 'Hong Kong': 'HK',
};
const drapeau = (pays) => {
  const c = DRAPEAUX[pays];
  return c ? String.fromCodePoint(...[...c].map((l) => 0x1f1e6 + l.charCodeAt(0) - 65)) : '';
};

function Etoiles({ note = 5, vide = false }) {
  return (
    <div className="tp-etoiles" role="img" aria-label={vide ? 'Note à venir' : `${note} étoiles sur 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} aria-hidden="true" style={{ background: !vide && i < note ? '#00b67a' : '#dcdce6' }}>★</span>
      ))}
    </div>
  );
}

export default function AvisCarrousel({ avis = [] }) {
  const cartes = avis.length ? avis : [1, 2, 3].map((n) => ({ id: `vide-${n}`, vide: true }));
  return (
    <div className="tp-bloc">
      <a href={AVIS_TRUSTPILOT} target="_blank" rel="noopener noreferrer" className="tp-lire-tout">Lire les avis sur Trustpilot ↗</a>
      <div className="tp-piste" tabIndex={0} aria-label="Faire défiler les avis">
        {cartes.map((a, i) => (
          <article key={a.id} className="tp-carte" aria-label={`${i + 1} / ${cartes.length}`}>
            <div className="tp-entete">
              <Etoiles note={a.note} vide={a.vide} />
              {a.pays && <span className="tp-pays">{drapeau(a.pays)} {a.pays}</span>}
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
                <a href={a.lien || AVIS_TRUSTPILOT} target="_blank" rel="noopener noreferrer" className="tp-lien">Lire l'avis sur Trustpilot ↗</a>
              </>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
