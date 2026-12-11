import PageLegale from '@/components/PageLegale';

export const metadata = { title: 'Mentions légales' };

export default function MentionsLegales() {
  return (
    <PageLegale titre="Mentions légales" maj="[DATE]">
      <h2>Éditrice du site</h2>
      <p>Le site maitresse-sassou.com est édité par [NOM ET PRÉNOM], exerçant sous le statut de [STATUT : micro-entreprise, société…], immatriculée sous le numéro [SIRET / NUMÉRO DE LICENCE], dont l'adresse est [ADRESSE].</p>
      <p>Contact : [E-MAIL] · Numéro de TVA : [NUMÉRO, si applicable].</p>
      <p>Directrice de la publication : [NOM ET PRÉNOM].</p>
      <h2>Hébergement</h2>
      <p>Le site est hébergé par Vercel Inc. (États-Unis), [ADRESSE À COPIER DEPUIS LE SITE DE VERCEL]. Les données des comptes sont hébergées par Supabase, dans la région [RÉGION CHOISIE].</p>
      <h2>Propriété intellectuelle</h2>
      <p>Les textes, livrets, vidéos et visuels du site appartiennent à [NOM]. Toute reproduction ou diffusion sans autorisation écrite est interdite.</p>
    </PageLegale>
  );
}
