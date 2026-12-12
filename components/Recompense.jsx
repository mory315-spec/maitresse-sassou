export default function Recompense({ fautes, total }) {
  if (!total || typeof fautes !== 'number') return null;
  const feu = fautes <= 1;
  const ballons = fautes === 0 || fautes === 2;
  const titre = fautes === 0 ? 'Sans faute, bravo !' : fautes === 1 ? 'Une seule erreur, très bien !' : fautes === 2 ? 'Deux erreurs, tu progresses !' : 'Continue, chaque essai te fait avancer.';
  return (
    <div className="recompense" aria-label={titre}>
      <strong>{titre}</strong>
      {(feu || ballons) && (
        <div className="recompense-scene" aria-hidden="true">
          {feu && <><span className="feu-artifice feu-artifice-a" /><span className="feu-artifice feu-artifice-b" /></>}
          {ballons && <><span className="ballon ballon-a" /><span className="ballon ballon-b" /><span className="ballon ballon-c" /></>}
        </div>
      )}
    </div>
  );
}
