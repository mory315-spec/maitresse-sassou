import PageLegale from '@/components/PageLegale';

export const metadata = { title: 'Politique de confidentialité' };

export default function Confidentialite() {
  return (
    <PageLegale titre="Politique de confidentialité" maj="[DATE]">
      <h2>Qui est responsable de tes données ?</h2>
      <p>[NOM ET PRÉNOM], éditrice du site, joignable à [E-MAIL].</p>
      <h2>Quelles données sont collectées ?</h2>
      <p>Pour le parent : l'adresse e-mail, et si tu les renseignes, ton prénom, ton pays et ton fuseau horaire. Pour l'enfant : uniquement son prénom et sa classe. Aucune autre donnée sur l'enfant n'est demandée.</p>
      <p>Le site garde aussi tes séances, tes achats et ta progression dans les programmes.</p>
      <h2>À quoi servent-elles ?</h2>
      <p>Elles servent à organiser les séances, à t'envoyer le lien Zoom et les rappels, à te donner accès à tes achats et à répondre à tes messages. Elles ne sont jamais vendues ni utilisées pour de la publicité.</p>
      <h2>Qui les traite ?</h2>
      <p>Ces services techniques traitent une partie des données pour le compte de l'enseignante : Supabase (comptes et base de données), Vercel (hébergement), Zoom (séances en visio), Resend (e-mails), [Vimeo ou Bunny Stream] (vidéos) et, plus tard, Stripe (paiements).</p>
      <h2>Combien de temps sont-elles gardées ?</h2>
      <p>Tant que ton compte est actif, puis [DURÉE, par exemple 3 ans] après ta dernière activité. Les factures sont gardées pendant la durée imposée par la loi.</p>
      <h2>Tes droits</h2>
      <p>Tu peux demander à voir, corriger ou supprimer tes données et celles de ton enfant en écrivant à [E-MAIL]. La réponse arrive sous un mois au plus tard.</p>
      <h2>Cookies</h2>
      <p>Le site utilise seulement les cookies nécessaires à la connexion à ton espace. Il n'utilise aucun cookie publicitaire ni de mesure d'audience.</p>
    </PageLegale>
  );
}
