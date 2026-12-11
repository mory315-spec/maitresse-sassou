import Link from 'next/link';
import { CONTACT } from '@/lib/contact';

export default function Footer() {
  return (
    <footer className="pied conteneur">
      <strong>Maîtresse Sassou</strong>
      <span>
        <a href={CONTACT.instagram}>@maitressesassou sur Instagram</a> · <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> · <a href={CONTACT.whatsapp}>WhatsApp</a>
      </span>
      <span>
        <Link href="/mentions-legales">Mentions légales</Link> · <Link href="/cgv">CGV</Link> · <Link href="/confidentialite">Confidentialité</Link>
      </span>
    </footer>
  );
}
