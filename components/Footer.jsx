import Link from 'next/link';
import { CONTACT } from '@/lib/contact';

export default function Footer() {
  return (
    <footer className="pied conteneur">
      <Link href="/" aria-label="Maîtresse Sassou, accueil" className="logo logo-pied">
        <img src="/logo-maitresse-sassou.png" alt="" width="300" height="100" />
      </Link>
      <span>
        <a href={CONTACT.instagram}>@maitressesassou sur Instagram</a> · <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> · <a href={CONTACT.whatsapp}>WhatsApp</a>
      </span>
      <span>
        <Link href="/installer">Installer l'application</Link> · <Link href="/mentions-legales">Mentions légales</Link> · <Link href="/cgv">CGV</Link> · <Link href="/confidentialite">Confidentialité</Link>
      </span>
    </footer>
  );
}
