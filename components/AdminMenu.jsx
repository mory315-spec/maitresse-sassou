import Link from 'next/link';

export default function AdminMenu({ actif }) {
  const liens = [['/admin', 'Planning'], ['/admin/programmes', 'Programmes'], ['/admin/boutique', 'Boutique'], ['/admin/avis', 'Avis']];
  return (
    <nav aria-label="Back-office" className="admin-menu">
      {liens.map(([href, texte]) => (
        <Link key={href} href={href} className={actif === href ? 'actif' : ''} aria-current={actif === href ? 'page' : undefined}>{texte}</Link>
      ))}
    </nav>
  );
}
