'use client';

import { useEffect, useState } from 'react';

export default function InstallerApplication() {
  const [invitation, setInvitation] = useState(null);
  const [installee, setInstallee] = useState(false);
  useEffect(() => {
    if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});
    setInstallee(window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true);
    const preparer = (event) => { event.preventDefault(); setInvitation(event); };
    window.addEventListener('beforeinstallprompt', preparer);
    return () => window.removeEventListener('beforeinstallprompt', preparer);
  }, []);
  if (installee) return <p className="encart">SassouSchool est installée sur ce téléphone.</p>;
  return (
    <div className="carte">
      <h2>Installer <strong>SassouSchool</strong></h2>
      {invitation && <button className="bouton" onClick={async () => { await invitation.prompt(); setInvitation(null); }}>Installer l'application</button>}
      <p><strong>iPhone :</strong> ouvre le site dans Safari, touche « Partager », puis « Sur l’écran d’accueil ».</p>
      <p><strong>Android :</strong> ouvre le menu du navigateur, puis « Installer l’application » ou « Ajouter à l’écran d’accueil ».</p>
    </div>
  );
}
