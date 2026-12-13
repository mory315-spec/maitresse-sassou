import { notFound } from 'next/navigation';
import { trouverLivret, couverture, prixLivret, titreCourt } from '@/lib/livrets';
import { envoyerMessage } from '@/app/contact/actions';

export const metadata = { title: 'Commander mon livret', robots: { index: false } };

const ARTICLE = { Français: 'de français', Mathématiques: 'de mathématiques', Anglais: 'd’anglais' };

export default async function Commander({ searchParams }) {
  const { livret: slug } = (await searchParams) ?? {};
  const l = trouverLivret(slug);
  if (!l) notFound();
  const court = titreCourt(l.titre);
  return (
    <main className="r-section commande2">
      <div className="r-conteneur commande2-grille">
        <div>
          <p className="r-surtitre">La boutique / {l.niveau}</p>
          <h1 className="inscription2-titre">Commander mon livret</h1>
          <div className="r-carte r-carte-bandeau commande2-livret" style={{ '--bandeau': 'var(--corail)' }}>
            <img src={couverture(l)} alt={`Couverture : ${l.titre}`} width="100" height="141" />
            <div>
              <h2>{l.matiere} · {court}</h2>
              <p>{l.niveau} <span aria-hidden="true">·</span> Format PDF</p>
              <p>Exercices et corrigés</p>
              <p className="commande2-prix">{prixLivret(l.prixCentimes)}</p>
            </div>
          </div>
          <p className="r-texte">Après ta demande, je t’envoie les modalités de paiement.<br />Tu recevras le PDF une fois le paiement confirmé.</p>
        </div>
        <form action={envoyerMessage} className="r-carte r-carte-bandeau inscription2-form commande2-form" style={{ '--bandeau': 'var(--vert)' }}>
          <h2 className="r-titre r-gauche">Ta <strong>demande</strong></h2>
          <input type="hidden" name="sujet" value={`Commande – ${l.titre}`} />
          <label htmlFor="nom">Ton prénom et ton nom</label>
          <input id="nom" name="nom" required autoComplete="name" />
          <label htmlFor="email">Ton adresse e-mail</label>
          <input id="email" name="email" type="email" required autoComplete="email" />
          <label htmlFor="pays">Ton pays</label>
          <input id="pays" name="pays" autoComplete="country-name" />
          <label htmlFor="message">Ton message</label>
          <textarea id="message" name="message" rows={3} required defaultValue={`Bonjour, je souhaite commander le livret ${ARTICLE[l.matiere] ?? ''} ${l.niveau} « ${court} ».`} />
          <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px' }}><label htmlFor="site_web">Ne pas remplir</label><input id="site_web" name="site_web" tabIndex={-1} autoComplete="off" /></div>
          <button className="r-bouton">Envoyer ma demande</button>
        </form>
      </div>
    </main>
  );
}
