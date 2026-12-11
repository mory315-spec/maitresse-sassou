import PageLegale from '@/components/PageLegale';

export const metadata = { title: 'Conditions générales de vente' };

export default function CGV() {
  return (
    <PageLegale titre="Conditions générales de vente" maj="[DATE]">
      <h2>1. Objet</h2>
      <p>Ces conditions s'appliquent aux ventes faites sur maitresse-sassou.com : séances individuelles en direct sur Zoom, forfaits de séances, livrets d'apprentissage au format PDF et programmes en vidéo.</p>
      <h2>2. Prix et paiement</h2>
      <p>Le prix applicable est celui affiché au moment de la commande. Pour les livrets PDF, la demande se fait via le formulaire de contact. Les modalités de paiement sont communiquées avant la validation de la commande.</p>
      <h2>3. Séances en direct</h2>
      <p>Chaque séance dure le temps indiqué au moment de la réservation. Le lien Zoom est envoyé par e-mail et reste disponible dans l'espace SassouSchool.</p>
      <p>Annulation par le parent : [DÉLAI, par exemple 24 heures] avant la séance, la séance est reportée ou remboursée. En deçà, elle est due. Si l'enseignante annule, la séance est reportée ou remboursée en totalité.</p>
      <h2>4. Livrets et programmes</h2>
      <p>Les livrets PDF complets sont envoyés après confirmation du paiement. Un aperçu gratuit est disponible dans la boutique. Les programmes s'ouvrent dans l'espace SassouSchool. Ils sont réservés à l'usage de la famille qui les achète et ne peuvent pas être partagés ni revendus.</p>
      <h2>5. Droit de rétractation</h2>
      <p>[À FAIRE VALIDER : pour un contenu numérique fourni immédiatement, le droit de rétractation peut ne pas s'appliquer si l'acheteur l'accepte expressément au moment de la commande. Les règles dépendent du pays de l'éditrice et de celui de l'acheteur.]</p>
      <h2>6. Responsabilité</h2>
      <p>L'enseignante s'engage à accompagner l'enfant avec sérieux. Elle ne peut pas garantir un résultat scolaire précis. Elle n'est pas responsable d'une coupure de connexion du côté de la famille.</p>
      <h2>7. Litiges</h2>
      <p>En cas de désaccord, écris d'abord à [E-MAIL] pour trouver une solution à l'amiable. À défaut : [MÉDIATEUR ET DROIT APPLICABLE].</p>
    </PageLegale>
  );
}
