import FormulaireEnfant from '@/components/ecole/FormulaireEnfant';

export const metadata = { title: 'Ajouter un enfant' };

export default async function Ajouter({ searchParams }) {
  const { erreur } = await searchParams;
  return (
    <div className="e-formulaire">
      <div className="e-entete-page"><h1>Ajouter un enfant</h1><p>Chaque enfant a son profil, sa classe et sa progression.</p></div>
      {erreur && <p className="e-correction ko">Indiquez le prénom et la classe.</p>}
      <div className="e-carte"><FormulaireEnfant suite="parent" /></div>
    </div>
  );
}
