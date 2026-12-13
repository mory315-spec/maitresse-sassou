import Link from 'next/link';
import { completerTheme } from '@/lib/site/defauts';

const externe = (l = '') => /^(https?:|mailto:|tel:)/.test(l);
const L = ({ href, children }) => externe(href) ? <a href={href}>{children}</a> : <Link href={href || '/'}>{children}</Link>;
const Ligne = ({ liens }) => liens?.length ? <span>{liens.map((x, i) => <span key={i}>{i > 0 && '\u00a0\u00a0·\u00a0\u00a0'}<L href={x.lien}>{x.texte}</L></span>)}</span> : null;

export default function Footer({ theme: brut }) {
  const theme = completerTheme(brut);
  return (
    <footer className="pied conteneur">
      <Link href="/" aria-label="Maîtresse Sassou, accueil" className="logo logo-pied">
        <img src={theme.logo || '/logo-maitresse-sassou.png'} alt="" width="300" height="100" />
      </Link>
      <div className="pied-liens">
        <Ligne liens={theme.pied.liens1} />
        <Ligne liens={theme.pied.liens2} />
        {theme.pied.texte && <span>{theme.pied.texte}</span>}
      </div>
    </footer>
  );
}
