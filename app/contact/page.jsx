import { envoyerMessage } from './actions';

export const metadata = { title: 'Contact' };

export default async function Contact({ searchParams }) {
  const { envoye, erreur, sujet } = await searchParams;
  const commandeLivret = typeof sujet === 'string' && sujet.startsWith('Commande – Mon livret');
  return (
    <main className="conteneur etroit">
      <h1 style={{ fontSize: 40 }}>Écris-<strong>moi</strong></h1>
      <p style={{ fontSize: 18 }}>{commandeLivret ? "Indique-moi le livret souhaité. Je te répondrai avec les modalités de paiement et d'envoi du PDF." : "Dis-moi dans quel pays tu vis et quel est le plus grand défi scolaire de ton enfant. Je te réponds personnellement."}</p>
      {envoye ? (
        <p className="encart">Merci, ton message est bien parti. Je te réponds dès que possible.</p>
      ) : (
        <form action={envoyerMessage} className="formulaire">
          {erreur && <p role="alert" className="encart" style={{ background: 'var(--peche)' }}>{erreur === '1' ? 'Merci de remplir ton nom, ton e-mail et ton message.' : "L'envoi n'a pas fonctionné. Réessaie dans quelques minutes."}</p>}
          <label htmlFor="nom">Ton prénom et ton nom</label>
          <input id="nom" name="nom" required autoComplete="name" />
          <label htmlFor="email">Ton e-mail</label>
          <input id="email" name="email" type="email" required autoComplete="email" />
          <label htmlFor="pays">Ton pays</label>
          <input id="pays" name="pays" autoComplete="country-name" />
          <label htmlFor="sujet">Sujet</label>
          <input id="sujet" name="sujet" defaultValue={typeof sujet === 'string' ? sujet : ''} />
          <label htmlFor="message">Ton message</label>
          <textarea id="message" name="message" rows={6} required defaultValue={commandeLivret ? `Bonjour, je souhaite commander ${sujet.replace('Commande – ', '')}.` : undefined} />
          <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px' }}>
            <label htmlFor="site_web">Ne pas remplir</label>
            <input id="site_web" name="site_web" tabIndex={-1} autoComplete="off" />
          </div>
          <button className="bouton">Envoyer</button>
        </form>
      )}
    </main>
  );
}
