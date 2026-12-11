import InstallerApplication from '@/components/InstallerApplication';

export const metadata = { title: "Installer l'application" };

export default function Installer() {
  return <main className="conteneur espace"><h1>Sur ton <strong>téléphone</strong></h1><InstallerApplication /></main>;
}
