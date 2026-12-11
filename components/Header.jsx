import Link from 'next/link';

export default function Header() {
  return (
    <header className="entete conteneur">
      <Link href="/" className="logo">Maîtresse Sassou</Link>
      <nav aria-label="Menu principal" className="menu">
        <Link href="/#cours">Cours en direct</Link>
        <Link href="/boutique">Boutique</Link>
        <Link href="/programmes">Programmes</Link>
        <Link href="/#services">Services</Link>
        <Link href="/avis">Avis</Link>
        <Link href="/#apropos">À propos</Link>
        <Link href="/espace" className="bouton">Espace élève</Link>
      </nav>
    </header>
  );
}
