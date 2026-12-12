'use client';

import Script from 'next/script';
import { useEffect, useRef } from 'react';

// Widget Trustpilot « Review Collector » (offre gratuite) : invite les parents à laisser un avis.
export default function TrustpilotAvis() {
  const ref = useRef(null);
  useEffect(() => {
    if (window.Trustpilot && ref.current) window.Trustpilot.loadFromElement(ref.current, true);
  }, []);
  return (
    <>
      <Script src="https://widget.trustpilot.com/bootstrap/v5/tp.widget.bootstrap.min.js" strategy="afterInteractive"
        onLoad={() => { if (ref.current) window.Trustpilot?.loadFromElement(ref.current, true); }} />
      <div ref={ref} className="trustpilot-widget" data-locale="fr-FR" data-template-id="56278e9abfbbba0bdcd568bc"
        data-businessunit-id="6b1cfbd6c52a7e1fc3d4020c" data-style-height="52px" data-style-width="100%"
        style={{ width: '100%', maxWidth: 520, margin: '0 auto' }}>
        <a href="https://fr.trustpilot.com/review/maitresse-sassou.com" target="_blank" rel="noopener">Laisser un avis sur Trustpilot</a>
      </div>
    </>
  );
}
