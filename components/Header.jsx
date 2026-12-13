'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import { completerTheme } from '@/lib/site/defauts';


const Trait = ({ d, taille = 18 }) => (
  <svg width={taille} height={taille} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>
);
const Telephone = () => <Trait d={<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" fill="currentColor" stroke="none" />} />;
const Toque = () => <Trait taille={22} d={<><path d="M22 10 12 5 2 10l10 5 10-5z" /><path d="M6 12v5c3 2 9 2 12 0v-5" /></>} />;
const Fleche = () => <Trait d={<><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>} />;
const Chevron = () => <Trait taille={16} d={<path d="m6 9 6 6 6-6" strokeWidth="2.6" />} />;

const externe = (l = '') => /^(https?:|mailto:|tel:)/.test(l);
const L = ({ href, children, ...p }) => externe(href) ? <a href={href} {...p}>{children}</a> : <Link href={href || '/'} {...p}>{children}</Link>;

export default function Header({ theme: brut }) {
  const theme = completerTheme(brut);
  const [ouvert, ouvrir] = useState(false);
  const [services, ouvrirServices] = useState(null);
  const bouton = useRef(null);
  const a = theme.annonce;
  return (
    <>
    {a.visible && a.texte && <div className="barre-annonce" style={{ background: a.fond, color: a.couleur }}>{a.lien ? <L href={a.lien} style={{ color: 'inherit' }}>{a.texte}</L> : a.texte}</div>}
    <header className="entete conteneur" onKeyDown={e => {
      if (e.key === 'Escape') { ouvrirServices(null); if (ouvert) { ouvrir(false); bouton.current?.focus(); } }
    }}>
      <Link href="/" className="logo" aria-label="Maîtresse Sassou, accueil">
        <img src={theme.logo || '/logo-maitresse-sassou.png'} alt="" width="300" height="100" />
      </Link>
      <button type="button" ref={bouton} className="menu-declencheur" aria-controls="navigation-site" aria-expanded={ouvert} aria-label={ouvert ? 'Fermer le menu' : 'Ouvrir le menu'} onClick={() => ouvrir(!ouvert)}>
        <span aria-hidden="true">{ouvert ? '×' : '☰'}</span>
      </button>
      <nav id="navigation-site" aria-label="Menu principal" className={ouvert ? 'menu menu-ouvert' : 'menu'} onClick={e => { if (e.target.closest('a')) { ouvrir(false); ouvrirServices(null); } }}>
        {theme.menu.map((m) => m.enfants?.length ? (
          <div key={m.id ?? m.texte} className="menu-services" onMouseEnter={() => ouvrirServices(m.id ?? m.texte)} onMouseLeave={() => ouvrirServices(null)}>
            <button type="button" aria-expanded={services === (m.id ?? m.texte)} onClick={() => ouvrirServices(services === (m.id ?? m.texte) ? null : (m.id ?? m.texte))}>{m.texte} <Chevron /></button>
            <div className="sous-menu" hidden={services !== (m.id ?? m.texte)}>
              {m.enfants.map((x, i) => <L key={i} href={x.lien}>{x.texte}</L>)}
            </div>
          </div>
        ) : <L key={m.id ?? m.texte} href={m.lien}>{m.texte}</L>)}
        {theme.bouton_appel.visible && <L href={theme.bouton_appel.lien} className="bouton bouton-contour menu-pilule">{theme.bouton_appel.icone !== 'aucune' && <Telephone />}{theme.bouton_appel.texte}</L>}
        {theme.bouton_ecole.visible && <L href={theme.bouton_ecole.lien} className="bouton menu-pilule menu-ecole">{theme.bouton_ecole.icone !== 'aucune' && <Toque />}{theme.bouton_ecole.texte}{theme.bouton_ecole.icone !== 'aucune' && <Fleche />}</L>}
      </nav>
    <style jsx global>{`
        .entete::after { content: ""; position: absolute; left: 50%; bottom: 0; width: 100vw; margin-left: -50vw; border-bottom: 1px solid #E8DDCC; pointer-events: none; }
        .entete .menu { gap: 8px 30px; font-size: 16px; }
        .entete .menu > a:not(.bouton), .menu-services > button { color: #1F2A4D; font-weight: 700; text-decoration: none; }
        .menu-services { position: relative; }
        .menu-services > button { display: inline-flex; align-items: center; gap: 6px; background: none; border: 0; padding: 0; font: inherit; font-weight: 700; cursor: pointer; }
        .sous-menu { position: absolute; top: 100%; left: -16px; padding-top: 12px; z-index: 30; }
        .sous-menu:not([hidden]) { display: flex; flex-direction: column; }
        .sous-menu::before { content: ""; position: absolute; inset: 12px 0 0; background: #fff; border-radius: 16px; box-shadow: 0 14px 36px rgba(31,42,77,.14); z-index: -1; }
        .sous-menu a { padding: 11px 18px; white-space: nowrap; color: #1F2A4D; text-decoration: none; font-weight: 400; }
        .sous-menu a:first-child { margin-top: 8px; }
        .sous-menu a:last-child { margin-bottom: 8px; font-weight: 700; color: var(--vert); }
        .sous-menu a:hover { background: #F6F0E6; }
        .menu-pilule { display: inline-flex !important; align-items: center; gap: 10px; border-radius: 999px !important; font-weight: 700; }
        .entete .menu .bouton-contour.menu-pilule { padding: 11px 22px; color: #1F2A4D; border-color: var(--vert); }
        .bouton-contour.menu-pilule svg { color: var(--vert); }
        .entete .menu .menu-ecole { padding: 13px 24px; margin-left: -10px; }
        .menu-declencheur { display: none; }
        .barre-annonce { text-align: center; font-weight: 700; font-size: 14px; padding: 9px 16px; }
        .barre-annonce a { text-decoration: none; }
        @media (max-width: 760px) {
          .entete.conteneur { display: grid; grid-template-columns: minmax(0,1fr) auto; gap: 0; align-items: center; padding: 10px 4.6vw; }
          .entete .logo { width: min(100%,230px); height: 52px; }
          .entete .logo img { width: 100%; height: auto; }
          .menu-declencheur { display: grid; place-items: center; width: 46px; height: 46px; padding: 0; border-radius: 50%; border: 1px solid var(--vert); background: transparent; color: var(--vert); font: bold 24px/1 Arial,sans-serif; cursor: pointer; }
          .entete .menu { display: none; }
          .entete .menu-ouvert { display: grid; grid-column: 1/-1; justify-content: stretch; margin: 8px 0 0; gap: 4px; }
          .menu-ouvert > a, .menu-services > button { padding: 10px 12px; }
          .sous-menu { position: static; padding: 0 0 0 12px; }
          .sous-menu::before { display: none; }
          .sous-menu a { padding: 8px 12px; white-space: normal; }
          .entete .menu .menu-ecole { margin-left: 0; justify-content: center; }
          .entete .menu .bouton-contour.menu-pilule { justify-content: center; }
        }
      `}</style>
    </header>
    </>
  );
}
