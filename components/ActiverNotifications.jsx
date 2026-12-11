'use client';

import { useState } from 'react';
import Link from 'next/link';

function cleBinaire(base64) {
  const remplie = (base64 + '='.repeat((4 - base64.length % 4) % 4)).replace(/-/g, '+').replace(/_/g, '/');
  return Uint8Array.from(atob(remplie), (c) => c.charCodeAt(0));
}

export default function ActiverNotifications() {
  const [etat, setEtat] = useState('');
  async function activer() {
    try {
      setEtat('Activation…');
      if (!('serviceWorker' in navigator) || !('PushManager' in window) || !('Notification' in window)) {
        return setEtat('Ce navigateur ne prend pas en charge les notifications.');
      }
      const r = await fetch('/api/push/abonnement');
      if (!r.ok) return setEtat('Les notifications ne sont pas encore configurées sur le serveur.');
      const { clePublique } = await r.json();
      const permission = await Notification.requestPermission();
      if (permission !== 'granted') return setEtat('Autorise les notifications dans les réglages du navigateur.');
      const service = await navigator.serviceWorker.register('/sw.js');
      const ancien = await service.pushManager.getSubscription();
      const abonnement = ancien || await service.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: cleBinaire(clePublique) });
      const sauvegarde = await fetch('/api/push/abonnement', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(abonnement) });
      setEtat(sauvegarde.ok ? 'Notifications activées sur cet appareil.' : "L'appareil n'a pas pu être enregistré.");
    } catch { setEtat('Activation impossible. Essaie depuis l’application installée sur ton téléphone.'); }
  }
  return (
    <div className="notifications-activation">
      <button type="button" className="bouton bouton-contour" onClick={activer}>Activer les notifications</button>
      <Link href="/installer">Installer sur mon téléphone</Link>
      {etat && <span role="status" className="petit">{etat}</span>}
    </div>
  );
}
