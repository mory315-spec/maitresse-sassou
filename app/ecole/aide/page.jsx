import Link from 'next/link';

export const metadata = { title: 'Aide' };

const FAQ = [
  ['Comment se passe une leçon ?', "Chaque leçon suit la méthode de Maîtresse Sassou : la leçon, je découvre des exemples, je comprends la règle à retenir, puis je m'entraîne et je travaille seul avec un petit quiz corrigé."],
  ['Que se passe-t-il si mon enfant se trompe ?', "Il peut revoir l'explication et réessayer. Après un deuxième essai, la bonne réponse s'affiche avec la règle à retenir. Rien n'est bloqué."],
  ['Comment reprendre là où on s\'est arrêté ?', "Sur le tableau de bord, le bouton « Continuer ma leçon » ouvre directement la dernière leçon commencée, à la bonne étape."],
  ['Comment ajouter un deuxième enfant ?', "Dans l'Espace parent, choisissez « Ajouter un enfant ». Chaque enfant a son profil, sa classe et sa progression."],
  ['Comment changer de classe ?', "Dans Mon profil, choisissez la nouvelle classe puis enregistrez. La progression déjà faite est conservée."],
  ['Comment installer SassouSchool sur la tablette ou le téléphone ?', "Ouvrez SassouSchool dans le navigateur, puis choisissez « Ajouter à l'écran d'accueil ». L'application s'ouvre alors comme une vraie application."],
];

export default function Aide() {
  return (
    <div style={{ maxWidth: 860 }}>
      <div className="e-entete-page"><h1>Aide</h1><p>Les réponses aux questions les plus fréquentes.</p></div>
      <div className="e-faq" style={{ marginTop: 22 }}>{FAQ.map(([q, r]) => <details key={q}><summary>{q}</summary><p>{r}</p></details>)}</div>
      <div className="e-carte" style={{ marginTop: 16 }}><p style={{ margin: 0 }}>Une autre question ? <Link href="/contact" className="e-lien-fleche">Écrire à Maîtresse Sassou →</Link></p></div>
    </div>
  );
}
