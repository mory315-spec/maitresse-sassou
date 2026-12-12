'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

// Compte les pages vues, sans cookie ni adresse IP
export default function SuiviVisites() {
  const chemin = usePathname();
  useEffect(() => {
    if (!chemin || chemin.startsWith('/admin') || chemin.startsWith('/apercu')) return;
    let v;
    try {
      v = localStorage.getItem('ms-visiteur');
      if (!v) { v = crypto.randomUUID(); localStorage.setItem('ms-visiteur', v); }
    } catch { v = 'anonyme-' + Math.random().toString(36).slice(2, 12); }
    const corps = JSON.stringify({ v, p: chemin });
    try {
      if (!navigator.sendBeacon?.('/api/visite', new Blob([corps], { type: 'application/json' }))) {
        fetch('/api/visite', { method: 'POST', body: corps, headers: { 'Content-Type': 'application/json' }, keepalive: true });
      }
    } catch {}
  }, [chemin]);
  return null;
}
