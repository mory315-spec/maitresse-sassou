import Link from 'next/link';
import { enfantActif, suiviEnfant, niveauInfo } from '@/lib/ecole';
import { Avatar } from '@/components/ecole/Coque';
import Icone from '@/components/ecole/Icone';
import FormulaireEnfant from '@/components/ecole/FormulaireEnfant';

export const metadata = { title: 'Mon profil' };

export default async function Profil({ searchParams }) {
  const { parent, enfant } = await enfantActif();
  const { ok } = await searchParams;
  const s = await suiviEnfant(enfant, parent.profil?.fuseau || 'Asia/Dubai');
  const n = niveauInfo(enfant.niveau);
  return (
    <div style={{ maxWidth: 820 }}>
      <div className="e-carte" style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
        <Avatar avatar={enfant.avatar} taille={110} />
        <div style={{ flex: 1 }}>
          <h1 style={{ fontSize: 38 }}>{enfant.prenom}</h1>
          <p style={{ margin: '6px 0 0', fontSize: 20 }}>{n ? `${n.code} · ${n.age}` : 'Classe à choisir'}</p>
          <p style={{ margin: '4px 0 0' }}>{s.totalTerminees} leçon{s.totalTerminees > 1 ? 's' : ''} terminée{s.totalTerminees > 1 ? 's' : ''} · {s.reussites} réussite{s.reussites > 1 ? 's' : ''}</p>
        </div>
      </div>
      {ok && <p className="e-message" style={{ marginTop: 16 }}>Profil enregistré.</p>}
      <h2 className="e-titre-section">Modifier mon profil</h2>
      <div className="e-carte"><FormulaireEnfant enfant={enfant} retour="/ecole/profil" /></div>
      <div className="e-liste" style={{ marginTop: 22 }}>
        <Link href="/ecole/choisir" className="e-carte e-action"><span className="e-action-icone" style={{ background: '#DCEDE5', color: '#2F6E5F' }}><Icone nom="parents" taille={30} /></span><span>Changer d'enfant</span><Icone nom="chevron" className="e-chevron" /></Link>
        <Link href="/ecole/parent" className="e-carte e-action"><span className="e-action-icone" style={{ background: '#F3C9BD', color: '#1F2A4D' }}><Icone nom="profil" taille={30} /></span><span>Espace parent</span><Icone nom="chevron" className="e-chevron" /></Link>
      </div>
    </div>
  );
}
