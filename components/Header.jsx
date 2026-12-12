'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';

export default function Header() {
  const [ouvert, ouvrir] = useState(false);
  const bouton = useRef(null);
  return (
    <header className="entete conteneur" onKeyDown={e => {
      if (ouvert && e.key === 'Escape') {
        ouvrir(false);
        bouton.current?.focus();
      }
    }}>
      <Link href="/" className="logo" aria-label="Maîtresse Sassou, accueil">
        <img src="/logo-maitresse-sassou.png" alt="" width="300" height="100" />
      </Link>
      <button type="button" ref={bouton} className="menu-declencheur" aria-controls="navigation-site" aria-expanded={ouvert} aria-label={ouvert ? 'Fermer le menu' : 'Ouvrir le menu'} onClick={() => ouvrir(!ouvert)}>
        <span aria-hidden="true">{ouvert ? '×' : '☰'}</span>
      </button>
      <nav id="navigation-site" aria-label="Menu principal" className={ouvert ? 'menu menu-ouvert' : 'menu'} onClick={e => { if (e.target.closest('a')) ouvrir(false); }}>
        <Link href="/#cours">Cours en direct</Link>
        <Link href="/boutique">Boutique</Link>
        <Link href="/programmes">Programmes</Link>
        <Link href="/#services">Services</Link>
        <Link href="/avis">Avis</Link>
        <Link href="/#apropos">À propos</Link>
        <Link href="/appel-decouverte" className="bouton bouton-contour">Appel gratuit</Link>
        <Link href="/espace" className="bouton">SassouSchool</Link>
      </nav>
    <style jsx global>{`
        .menu-declencheur { display: none; }
        @media (max-width: 760px) {
          .entete.conteneur { display: grid; grid-template-columns: minmax(0,1fr) auto; gap: 0; align-items: center; padding: 10px 4.6vw; border-bottom: 1px solid #e8ddcc; }
          .entete .logo { width: min(100%,230px); height: 52px; }
          .entete .logo img { width: 100%; height: auto; }
          .menu-declencheur { display: grid; place-items: center; width: 46px; height: 46px; padding: 0; border-radius: 50%; border: 1px solid var(--vert); background: transparent; color: var(--vert); font: bold 24px/1 Arial,sans-serif; cursor: pointer; }
          .entete .menu { display: none; }
          .entete .menu-ouvert { display: grid; grid-column: 1/-1; justify-content: stretch; margin: 8px 0 0; gap: 4px; }
          .menu-ouvert a { padding: 10px 12px; }
        }
      `}</style>
    </header>
  );
}
