'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { deconnexion } from '@/app/espace/actions';

const LIENS = [
  ['/admin', 'Accueil et planning', '🏠'],
  ['/admin/programmes', 'Programmes', '📚'],
  ['/admin/boutique', 'Boutique', '🛍️'],
  ['/admin/avis', 'Avis', '⭐'],
  ['/admin/site', 'Site Internet', '🖥️'],
  ['/admin/messages', 'Messages', '✉️'],
];

export default function AdminBarre() {
  const chemin = usePathname();
  const [ouvert, ouvrir] = useState(false);
  return (
    <aside className={`admin-barre ${ouvert ? 'ouvert' : ''}`}>
      <div className="admin-barre-haut">
        <Link href="/admin" className="admin-logo"><img src="/logo-maitresse-sassou.png" alt="" width="34" height="34" /> Back-office</Link>
        <button type="button" className="admin-burger" aria-expanded={ouvert} aria-label="Menu" onClick={() => ouvrir(!ouvert)}>☰</button>
      </div>
      <nav aria-label="Back-office" onClick={() => ouvrir(false)}>
        {LIENS.map(([href, texte, icone]) => (
          <Link key={href} href={href} className={chemin === href ? 'actif' : ''} aria-current={chemin === href ? 'page' : undefined}>
            <span aria-hidden="true">{icone}</span>{texte}
          </Link>
        ))}
        <hr />
        <Link href="/"><span aria-hidden="true">🌐</span>Voir le site</Link>
        <Link href="/sassouschool"><span aria-hidden="true">🎓</span>SassouSchool</Link>
        <Link href="/espace#mot-de-passe"><span aria-hidden="true">🔑</span>Mon mot de passe</Link>
        <form action={deconnexion}><input type="hidden" name="vers" value="admin" /><button type="submit" className="admin-deconnexion"><span aria-hidden="true">🚪</span>Se déconnecter</button></form>
      </nav>
    </aside>
  );
}
