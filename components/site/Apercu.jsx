'use client';

import { useEffect, useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import RenduSections from '@/components/site/RenduSections';
import { cssTheme } from '@/lib/site/defauts';

// Aperçu en direct, affiché dans l'éditeur « Site Internet » du back-office
export default function Apercu({ page, pages: p0, theme: t0, donnees }) {
  const [etat, setEtat] = useState({ pages: p0, theme: t0, choisie: null });
  useEffect(() => {
    const recevoir = (e) => {
      if (e.origin !== window.location.origin || !e.data || e.data.source !== 'editeur-site') return;
      if (e.data.type === 'reglages') setEtat((s) => ({ ...s, pages: e.data.pages ?? s.pages, theme: e.data.theme ?? s.theme }));
      if (e.data.type === 'choisir') {
        setEtat((s) => ({ ...s, choisie: e.data.id }));
        if (e.data.id) document.querySelector(`[data-section="${CSS.escape(e.data.id)}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (e.data.id === 'entete') window.scrollTo({ top: 0, behavior: 'smooth' });
        if (e.data.id === 'pied') window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
      }
    };
    window.addEventListener('message', recevoir);
    window.parent?.postMessage({ source: 'apercu-site', type: 'pret' }, window.location.origin);
    return () => window.removeEventListener('message', recevoir);
  }, []);

  function clic(e) {
    const lien = e.target.closest('a');
    if (lien) e.preventDefault();
    const zone = e.target.closest('[data-section]')?.dataset.section ?? (e.target.closest('.entete, .barre-annonce') ? 'entete' : e.target.closest('.pied') ? 'pied' : null);
    if (zone) window.parent?.postMessage({ source: 'apercu-site', type: 'choisir', id: zone }, window.location.origin);
  }

  const c = etat.choisie;
  return (
    <div className="apercu-site" onClickCapture={clic}>
      <style dangerouslySetInnerHTML={{ __html: cssTheme(etat.theme) + `
        .apercu-section:hover, .apercu-site .entete:hover, .apercu-site .pied:hover { outline: 2px dashed #2C6ECB; outline-offset: -2px; cursor: pointer; }
        ${c ? `[data-section="${String(c).replace(/[^a-z0-9-]/gi, '')}"]` : '.rien'} { outline: 2px solid #2C6ECB !important; outline-offset: -2px; }
        ${c === 'entete' ? '.apercu-site .entete' : '.rien'} { outline: 2px solid #2C6ECB; outline-offset: -2px; }
        ${c === 'pied' ? '.apercu-site .pied' : '.rien'} { outline: 2px solid #2C6ECB; outline-offset: -2px; }
      ` }} />
      <Header theme={etat.theme} />
      <RenduSections sections={etat.pages[page] ?? []} donnees={donnees} apercu decor={page === 'accueil'} />
      <Footer theme={etat.theme} />
    </div>
  );
}
