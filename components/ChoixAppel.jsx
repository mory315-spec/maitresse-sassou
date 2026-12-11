'use client';

import { useMemo, useState, useTransition } from 'react';
import { reserverAppel } from '@/app/appel-decouverte/actions';

const NIVEAUX = ['Maternelle', 'CP', 'CE1', 'CE2', 'CM1', 'CM2', '6e ou plus'];

export default function ChoixAppel({ creneaux, whatsapp }) {
  const fuseau = useMemo(() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone; } catch { return 'Asia/Dubai'; } }, []);
  const [choisi, setChoisi] = useState(null);
  const [etat, setEtat] = useState(null);
  const [enCours, demarrer] = useTransition();

  const jours = useMemo(() => {
    const fJour = new Intl.DateTimeFormat('fr-FR', { timeZone: fuseau, weekday: 'long', day: 'numeric', month: 'long' });
    const fHeure = new Intl.DateTimeFormat('fr-FR', { timeZone: fuseau, hour: '2-digit', minute: '2-digit' });
    const m = new Map();
    for (const c of creneaux) {
      const d = new Date(c.debut);
      const k = fJour.format(d);
      if (!m.has(k)) m.set(k, []);
      m.get(k).push({ ...c, heure: fHeure.format(d).replace(':', 'h') });
    }
    return [...m.entries()];
  }, [creneaux, fuseau]);

  if (etat?.ok) {
    return (
      <div className="encart" role="status" style={{ marginTop: 24 }}>
        <h2>C'est réservé !</h2>
        <p>Tu vas recevoir un e-mail de confirmation avec le lien Zoom. À très vite !</p>
      </div>
    );
  }

  if (!jours.length) {
    return (
      <div className="encart" style={{ marginTop: 24 }}>
        <p>Aucun créneau n'est ouvert pour le moment. Écris-moi sur WhatsApp et je te propose un horaire.</p>
        <a href={whatsapp} className="bouton">Écrire sur WhatsApp</a>
      </div>
    );
  }

  const c = creneaux.find((x) => x.id === choisi);
  return (
    <div style={{ marginTop: 24 }}>
      <p className="petit">Horaires affichés à ton heure locale ({fuseau.split('/').pop().replace(/_/g, ' ')}).</p>
      <div className="appel-jours">
        {jours.map(([jour, liste]) => (
          <div key={jour} className="appel-jour">
            <h3>{jour}</h3>
            <div className="appel-heures">
              {liste.map((x) => (
                <button key={x.id} type="button" aria-pressed={choisi === x.id}
                  className={`bouton ${choisi === x.id ? '' : 'bouton-contour'}`}
                  onClick={() => { setChoisi(x.id); setEtat(null); }}>{x.heure}</button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {c && (
        <form className="formulaire encart" style={{ marginTop: 24 }} onSubmit={(e) => {
          e.preventDefault();
          const f = Object.fromEntries(new FormData(e.currentTarget));
          demarrer(async () => setEtat(await reserverAppel({ ...f, creneauId: c.id, fuseau })));
        }}>
          <h2 style={{ fontSize: 24 }}>Tes coordonnées</h2>
          <label htmlFor="ap-prenom">Ton prénom *</label>
          <input id="ap-prenom" name="prenom" required autoComplete="given-name" />
          <label htmlFor="ap-email">Ton e-mail *</label>
          <input id="ap-email" name="email" type="email" required autoComplete="email" />
          <label htmlFor="ap-tel">Ton WhatsApp</label>
          <input id="ap-tel" name="telephone" type="tel" autoComplete="tel" placeholder="+971 …" />
          <label htmlFor="ap-enfant">Prénom de ton enfant</label>
          <input id="ap-enfant" name="enfant" />
          <label htmlFor="ap-niveau">Sa classe</label>
          <select id="ap-niveau" name="niveau" defaultValue="">
            <option value="">—</option>
            {NIVEAUX.map((n) => <option key={n}>{n}</option>)}
          </select>
          <label htmlFor="ap-message">Ce dont tu veux parler</label>
          <textarea id="ap-message" name="message" rows={3} />
          <input name="site" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: -9999 }} />
          {etat?.erreur && <p role="alert" style={{ color: 'var(--brique)' }}>{etat.erreur}</p>}
          <button className="bouton" disabled={enCours}>{enCours ? 'Réservation…' : 'Confirmer mon appel gratuit'}</button>
        </form>
      )}
    </div>
  );
}
