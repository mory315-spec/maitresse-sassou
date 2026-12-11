const COULEURS = ['var(--corail)', 'var(--menthe)', 'var(--soleil)'];

function Etoiles({ note = 5 }) {
  return (
    <span role="img" aria-label={`${note} étoiles sur 5`} style={{ display: 'flex', gap: 3 }}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2l3 7h7l-5.5 4.5 2 7.5-6.5-4.5-6.5 4.5 2-7.5L2 9h7z" fill={i < note ? '#F6C453' : '#E5DED2'} />
        </svg>
      ))}
    </span>
  );
}

export default function ListeAvis({ avis }) {
  return (
    <div className="grille" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
      {avis.map((a, i) => (
        <figure key={a.id} className="carte" style={{ margin: 0, borderTop: `8px solid ${COULEURS[i % 3]}` }}>
          <Etoiles note={a.note} />
          <blockquote style={{ margin: 0, fontSize: 16, lineHeight: 1.6, whiteSpace: 'pre-line' }}>{a.texte}</blockquote>
          <figcaption style={{ fontWeight: 800, color: 'var(--titre)', marginTop: 'auto' }}>{a.auteur}</figcaption>
        </figure>
      ))}
    </div>
  );
}
