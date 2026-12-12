import { redirect } from 'next/navigation';
import { utilisateurConnecte } from '@/lib/supabase/server';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { jourLocal, heureLocale, lundiDe, ajouterJours, libelleJour } from '@/lib/temps';
import Planning from '@/components/Planning';
import AdminMenu from '@/components/AdminMenu';
import ActiverNotifications from '@/components/ActiverNotifications';
import StatsDirect from '@/components/StatsDirect';

export const metadata = { title: 'Back-office' };

export default async function Admin({ searchParams }) {
  const moi = await utilisateurConnecte();
  if (!moi) redirect('/connexion?suite=/admin');
  if (moi.profil?.role !== 'admin') redirect('/espace');

  const fuseau = moi.profil.fuseau || 'Asia/Dubai';
  const { semaine } = await searchParams;
  const lundi = lundiDe(/^\d{4}-\d{2}-\d{2}$/.test(semaine ?? '') ? semaine : jourLocal(new Date(), fuseau));
  const jours = Array.from({ length: 7 }, (_, i) => ajouterJours(lundi, i));

  const db = supabaseAdmin();
  const [{ data: creneaux }, { data: enfants }] = await Promise.all([
    db.from('creneaux')
      .select('id, debut, duree_min, statut, type, contact, zoom_lien, enfant_id, enfants(prenom)')
      .gte('debut', `${ajouterJours(lundi, -1)}T00:00:00Z`)
      .lt('debut', `${ajouterJours(lundi, 8)}T00:00:00Z`)
      .neq('statut', 'annule')
      .order('debut'),
    db.from('enfants').select('id, prenom, niveau').order('prenom'),
  ]);

  const colonnes = jours.map((jour) => ({
    jour,
    libelle: libelleJour(jour),
    creneaux: (creneaux ?? [])
      .filter((c) => jourLocal(new Date(c.debut), fuseau) === jour)
      .map((c) => ({
        id: c.id,
        heure: heureLocale(new Date(c.debut), fuseau),
        minutes: (([h, m]) => +h * 60 + +m)(heureLocale(new Date(c.debut), fuseau).split(':')),
        duree: c.duree_min,
        statut: c.statut,
        prenom: c.enfants?.prenom ?? null,
        zoom: c.zoom_lien,
        type: c.type,
        contact: c.contact,
      })),
  }));

  return (
    <main style={{ paddingBottom: 80 }}>
      <h1 style={{ fontSize: 30 }}>Bonjour <strong>Sassou</strong></h1>
      <StatsDirect />
      <ActiverNotifications />
      <Planning
        colonnes={colonnes}
        enfants={enfants ?? []}
        fuseau={fuseau}
        semainePrecedente={ajouterJours(lundi, -7)}
        semaineSuivante={ajouterJours(lundi, 7)}
        titreSemaine={`Du ${libelleJour(jours[0])} au ${libelleJour(jours[6])}`}
      />
    </main>
  );
}
