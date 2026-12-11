import Link from 'next/link';

export default function Header() {
  return (
    <header className="entete conteneur">
      <Link href="/" className="logo" aria-label="Maîtresse Sassou, accueil">
        <img src="/logo-maitresse-sassou.png" alt="" width="300" height="100" />
      </Link>
      <nav aria-label="Menu principal" className="menu">
        <Link href="/#cours">Cours en direct</Link>
        <Link href="/boutique">Boutique</Link>
        <Link href="/programmes">Programmes</Link>
        <Link href="/#services">Services</Link>
        <Link href="/avis">Avis</Link>
        <Link href="/#apropos">À propos</Link>
        <Link href="/appel-decouverte" className="bouton bouton-contour">Appel gratuit</Link>
        <Link href="/espace" className="bouton">SassouSchool</Link>
      </nav>
    </header>
  );
}
