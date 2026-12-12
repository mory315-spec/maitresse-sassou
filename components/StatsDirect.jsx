'use client';

import { useEffect, useState } from 'react';

const NOMS = { '/': 'Accueil', '/boutique': 'Boutique', '/programmes': 'Programmes', '/services': 'Services', '/a-propos': 'À propos', '/avis': 'Avis', '/appel-decouverte': 'Appel gratuit', '/contact': 'Contact' };

function Lieux({ liste }) {
  if (!liste?.length) return null;
  return (
    <ul className="stat-lieux">
      {liste.map((l) => <li key={l.lieu}><span>📍 {l.lieu}</span><strong>{l.visiteurs}</strong></li>)}
    </ul>
  );
}

export default function StatsDirect() {
  const [s, setS] = useState(null);
  useEffect(() => {
    let actif = true;
    const charger = () => fetch('/api/admin/stats', { cache: 'no-store' }).then((r) => r.ok ? r.json() : null).then((d) => actif && d && setS(d)).catch(() => {});
    charger();
    const t = setInterval(charger, 20000);
    return () => { actif = false; clearInterval(t); };
  }, []);
  const n = (x) => (s ? x : '…');
  return (
    <section className="stats-direct" aria-label="Visites du site">
      <div className="stat-carte stat-live">
        <p className="stat-libelle"><span className="point-live" aria-hidden="true" /> En direct</p>
        <p className="stat-chiffre">{n(s?.direct)}</p>
        <p className="stat-detail">{s?.pagesDirect?.length ? s.pagesDirect.map(([p, c]) => `${NOMS[p] || p} (${c})`).join(' · ') : 'visiteur(s) sur les 5 dernières minutes'}</p>
        <Lieux liste={s?.lieuxDirect} />
      </div>
      <div className="stat-carte">
        <p className="stat-libelle">Visites aujourd'hui</p>
        <p className="stat-chiffre">{n(s?.jour.visiteurs)}</p>
        <p className="stat-detail">{n(s?.jour.pages)} pages vues</p>
        <Lieux liste={s?.lieuxJour} />
      </div>
      <div className="stat-carte">
        <p className="stat-libelle">Visites cette semaine</p>
        <p className="stat-chiffre">{n(s?.semaine.visiteurs)}</p>
        <p className="stat-detail">{n(s?.semaine.pages)} pages vues · depuis lundi</p>
        <Lieux liste={s?.lieuxSemaine} />
      </div>
    </section>
  );
}
