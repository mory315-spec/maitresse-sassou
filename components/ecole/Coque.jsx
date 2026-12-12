'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Icone from '@/components/ecole/Icone';
import { deconnexion } from '@/app/espace/actions';

const PRINCIPAL = [
  ['/ecole', 'Tableau de bord', 'accueil'],
  ['/ecole/lecons', 'Mes leçons', 'livre'],
  ['/ecole/exercices', 'Mes exercices', 'crayon'],
  ['/ecole/progression', 'Ma progression', 'progression'],
  ['/ecole/reussites', 'Mes réussites', 'etoile'],
];
const SECONDAIRE = [
  ['/ecole/quiz', 'Mes quiz', 'quiz'],
  ['/ecole/programmes', 'Les programmes', 'grille'],
  ['/ecole/profil', 'Mon profil', 'profil'],
  ['/ecole/parent', 'Espace parent', 'parents'],
  ['/ecole/parametres', 'Paramètres', 'reglages'],
  ['/ecole/aide', 'Aide', 'aide'],
];
const BAS = [
  ['/ecole', 'Accueil', 'accueil'],
  ['/ecole/lecons', 'Leçons', 'livre'],
  ['/ecole/progression', 'Progression', 'barres'],
  ['/ecole/profil', 'Profil', 'profil'],
];

const actif = (chemin, href) => (href === '/ecole' ? chemin === '/ecole' : chemin === href || chemin.startsWith(`${href}/`));

export function Avatar({ avatar, taille = 44, className = '' }) {
  return <img src={`/ecole/avatar-${avatar || 'renard'}.jpg`} alt="" width={taille} height={taille} className={`ecole-avatar ${className}`} style={{ width: taille, height: taille }} />;
}

export default function Coque({ enfant, notifications = [], children }) {
  const chemin = usePathname() || '/ecole';
  const [menu, ouvrirMenu] = useState(false);
  const [cloche, ouvrirCloche] = useState(false);
  const [tiroir, ouvrirTiroir] = useState(false);
  const zone = useRef(null);

  useEffect(() => { ouvrirMenu(false); ouvrirCloche(false); ouvrirTiroir(false); }, [chemin]);
  useEffect(() => {
    const fermer = (e) => { if (zone.current && !zone.current.contains(e.target)) { ouvrirMenu(false); ouvrirCloche(false); } };
    document.addEventListener('click', fermer);
    return () => document.removeEventListener('click', fermer);
  }, []);

  const liensMenu = (
    <>
      {SECONDAIRE.map(([href, texte, icone]) => (
        <Link key={href} href={href} className={actif(chemin, href) ? 'actif' : ''}><Icone nom={icone} taille={20} />{texte}</Link>
      ))}
      <Link href="/ecole/choisir"><Icone nom="parents" taille={20} />Changer d'enfant</Link>
      <Link href="/"><Icone nom="externe" taille={20} />Retour au site</Link>
      <form action={deconnexion}><input type="hidden" name="vers" value="ecole" /><button type="submit"><Icone nom="sortie" taille={20} />Se déconnecter</button></form>
    </>
  );

  return (
    <div className="ecole-coque">
      <header className="ecole-entete" ref={zone}>
        <div className="ecole-marques">
          <Link href="/" className="ecole-logo-site" aria-label="Site Maîtresse Sassou"><img src="/logo-maitresse-sassou.png" alt="Maîtresse Sassou" height="46" /></Link>
          <span className="ecole-separateur" aria-hidden="true" />
          <Link href="/ecole" className="ecole-titre-plateforme">
            <strong>SassouSchool</strong>
            <span>L'école en ligne de Maîtresse Sassou</span>
          </Link>
        </div>
        <Link href="/ecole" className="ecole-titre-mobile">SassouSchool</Link>
        {enfant && (
          <div className="ecole-entete-actions">
            <div className="ecole-deroulant">
              <button type="button" className="ecole-cloche" aria-label="Notifications" aria-expanded={cloche} onClick={() => { ouvrirCloche(!cloche); ouvrirMenu(false); }}>
                <Icone nom="cloche" taille={26} />
                {notifications.length > 0 && <span className="ecole-pastille-notif" aria-hidden="true" />}
              </button>
              {cloche && (
                <div className="ecole-panneau ecole-panneau-notifs">
                  <p className="ecole-panneau-titre">Notifications</p>
                  {notifications.length ? notifications.map((n) => (
                    <Link key={n.texte} href={n.lien} className="ecole-notif"><Icone nom={n.icone} taille={18} />{n.texte}</Link>
                  )) : <p className="ecole-vide">Aucune notification pour le moment.</p>}
                </div>
              )}
            </div>
            <div className="ecole-deroulant">
              <button type="button" className="ecole-profil-bouton" aria-expanded={menu} onClick={() => { ouvrirMenu(!menu); ouvrirCloche(false); }}>
                <Avatar avatar={enfant.avatar} taille={56} />
                <span>{enfant.prenom}</span>
                <Icone nom="chevronBas" taille={20} />
              </button>
              {menu && <nav className="ecole-panneau ecole-panneau-menu" aria-label="Menu du profil">{liensMenu}</nav>}
            </div>
            <button type="button" className="ecole-profil-mobile" aria-label="Ouvrir le menu" onClick={() => ouvrirTiroir(true)}>
              <Icone nom="profil" taille={24} />
            </button>
          </div>
        )}
      </header>

      {enfant && (
        <aside className="ecole-menu" aria-label="Menu SassouSchool">
          <Link href="/ecole" className="ecole-menu-marque">
            <img src="/app-icon-192.png" alt="" width="40" height="40" />
            <span>SassouSchool</span>
          </Link>
          <nav>
            {PRINCIPAL.map(([href, texte, icone]) => (
              <Link key={href} href={href} className={actif(chemin, href) ? 'actif' : ''} aria-current={actif(chemin, href) ? 'page' : undefined}>
                <Icone nom={icone} taille={26} />{texte}
              </Link>
            ))}
            <hr />
            <Link href="/ecole/parent" className={actif(chemin, '/ecole/parent') ? 'actif' : ''}><Icone nom="parents" taille={26} />Espace parent</Link>
          </nav>
          <Link href="/ecole/aide" className="ecole-aide">
            <Icone nom="aide" taille={28} />
            <span><strong>Besoin d'aide ?</strong><small>Consulter la FAQ</small></span>
            <Icone nom="externe" taille={18} />
          </Link>
        </aside>
      )}

      <main className={`ecole-contenu ${enfant ? '' : 'ecole-contenu-seul'}`}>{children}</main>

      {enfant && (
        <nav className="ecole-barre-bas" aria-label="Navigation">
          {BAS.map(([href, texte, icone]) => (
            <Link key={href} href={href} className={actif(chemin, href) ? 'actif' : ''} aria-current={actif(chemin, href) ? 'page' : undefined}>
              <Icone nom={icone} taille={26} />{texte}
            </Link>
          ))}
        </nav>
      )}

      {tiroir && (
        <div className="ecole-tiroir-fond" onClick={() => ouvrirTiroir(false)}>
          <nav className="ecole-tiroir" aria-label="Menu" onClick={(e) => e.stopPropagation()}>
            <div className="ecole-tiroir-haut">
              <Avatar avatar={enfant?.avatar} taille={48} />
              <strong>{enfant?.prenom}</strong>
              <button type="button" aria-label="Fermer" onClick={() => ouvrirTiroir(false)}><Icone nom="croix" /></button>
            </div>
            {[...PRINCIPAL, ...SECONDAIRE].filter(([h], i, t) => t.findIndex(([x]) => x === h) === i).map(([href, texte, icone]) => (
              <Link key={href} href={href} className={actif(chemin, href) ? 'actif' : ''}><Icone nom={icone} taille={20} />{texte}</Link>
            ))}
            <Link href="/ecole/choisir"><Icone nom="parents" taille={20} />Changer d'enfant</Link>
            <Link href="/"><Icone nom="externe" taille={20} />Retour au site</Link>
            <form action={deconnexion}><input type="hidden" name="vers" value="ecole" /><button type="submit"><Icone nom="sortie" taille={20} />Se déconnecter</button></form>
          </nav>
        </div>
      )}
    </div>
  );
}
