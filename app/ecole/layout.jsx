import { Lato } from 'next/font/google';
import Coque from '@/components/ecole/Coque';
import { enfantActif, suiviEnfant } from '@/lib/ecole';
import './ecole.css';

const lato = Lato({ subsets: ['latin'], weight: ['400', '700', '900'], display: 'swap' });

export const metadata = {
  title: { default: 'SassouSchool', template: '%s · SassouSchool' },
  description: "SassouSchool, l'école en ligne de Maîtresse Sassou.",
};

export default async function LayoutEcole({ children }) {
  const { parent, enfant } = await enfantActif({ obligatoire: false });
  const notifications = [];
  if (enfant) {
    const s = await suiviEnfant(enfant, parent.profil?.fuseau || 'Asia/Dubai');
    if (s.derniere) notifications.push({ texte: `Reprendre : ${s.derniere.titre.split(' · ').pop()}`, lien: `/ecole/lecons/${s.derniere.id}`, icone: 'livre' });
    if (s.leconsSemaine >= s.objectif) notifications.push({ texte: 'Bravo, ton objectif de la semaine est atteint !', lien: '/ecole/reussites', icone: 'trophee' });
    if (s.aRevoir.length) notifications.push({ texte: `${s.aRevoir.length} notion${s.aRevoir.length > 1 ? 's' : ''} à revoir`, lien: '/ecole/progression', icone: 'ampoule' });
  }
  return (
    <div className={lato.className}>
      <Coque enfant={enfant} notifications={notifications}>{children}</Coque>
    </div>
  );
}
