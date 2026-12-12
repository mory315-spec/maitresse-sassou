'use client';

import { useEffect, useRef } from 'react';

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
  const piste = useRef(null);

  // Avance d'un avis toutes les 4 s ; pause pendant que le visiteur survole ou fait défiler lui-même.
  useEffect(() => {
    const el = piste.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let pauseJusqua = 0;
    const pause = (ms) => { pauseJusqua = Date.now() + ms; };
    const survol = () => pause(1e9);
    const sortie = () => pause(4000);
    const touche = () => pause(8000);
    el.addEventListener('mouseenter', survol);
    el.addEventListener('mouseleave', sortie);
    el.addEventListener('touchstart', touche, { passive: true });
    el.addEventListener('wheel', touche, { passive: true });
    el.addEventListener('focusin', survol);
    el.addEventListener('focusout', sortie);
    const minuteur = setInterval(() => {
      if (Date.now() < pauseJusqua || document.hidden) return;
      const carte = el.firstElementChild;
      if (!carte) return;
      const pas = carte.offsetWidth + 20;
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 8) el.scrollTo({ left: 0, behavior: 'smooth' });
      else el.scrollBy({ left: pas, behavior: 'smooth' });
    }, 4000);
    return () => {
      clearInterval(minuteur);
      el.removeEventListener('mouseenter', survol);
      el.removeEventListener('mouseleave', sortie);
      el.removeEventListener('touchstart', touche);
      el.removeEventListener('wheel', touche);
      el.removeEventListener('focusin', survol);
      el.removeEventListener('focusout', sortie);
    };
  }, []);
  return (
    <div className="tp-bloc">
      {avis.some((a) => a.lien) && <a href={AVIS_TRUSTPILOT} target="_blank" rel="noopener noreferrer" className="tp-lire-tout">Lire les avis sur Trustpilot ↗</a>}
      <div className="tp-piste" ref={piste} tabIndex={0} aria-label="Faire défiler les avis">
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
