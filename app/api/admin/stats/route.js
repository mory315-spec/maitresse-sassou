import { utilisateurConnecte } from '@/lib/supabase/server';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { jourLocal, lundiDe, localVersUtc } from '@/lib/temps';

export const dynamic = 'force-dynamic';

export async function GET() {
  const moi = await utilisateurConnecte();
  if (moi?.profil?.role !== 'admin') return Response.json({ erreur: 'interdit' }, { status: 403 });
  const fuseau = moi.profil.fuseau || 'Asia/Dubai';
  const maintenant = new Date();
  const aujourdhui = jourLocal(maintenant, fuseau);
  const debutJour = localVersUtc(`${aujourdhui}T00:00`, fuseau);
  const debutSemaine = localVersUtc(`${lundiDe(aujourdhui)}T00:00`, fuseau);
  const ilYa5min = new Date(maintenant - 5 * 60 * 1000);

  const { data } = await supabaseAdmin().from('visites').select('visiteur, chemin, cree_le, ville, pays')
    .gte('cree_le', debutSemaine.toISOString()).order('cree_le', { ascending: false }).limit(20000);
  const lignes = data ?? [];
  const uniques = (liste) => new Set(liste.map((l) => l.visiteur)).size;
  const jour = lignes.filter((l) => new Date(l.cree_le) >= debutJour);
  const direct = lignes.filter((l) => new Date(l.cree_le) >= ilYa5min);
  const pagesDirect = Object.entries(direct.reduce((t, l) => ({ ...t, [l.chemin]: (t[l.chemin] || 0) + 1 }), {}))
    .sort((a, b) => b[1] - a[1]).slice(0, 3);

  const noms = new Intl.DisplayNames(['fr'], { type: 'region' });
  const nomPays = (c) => { try { return c ? noms.of(c) : 'Inconnu'; } catch { return c; } };
  // Lieux : un visiteur compte une fois par lieu
  const lieux = (liste) => {
    const vus = new Map();
    for (const l of liste) {
      const cle = `${l.ville || ''}|${l.pays || ''}`;
      if (!vus.has(cle)) vus.set(cle, new Set());
      vus.get(cle).add(l.visiteur);
    }
    return [...vus.entries()].map(([cle, v]) => {
      const [ville, pays] = cle.split('|');
      return { lieu: ville ? `${ville}, ${nomPays(pays)}` : nomPays(pays), visiteurs: v.size };
    }).sort((a, b) => b.visiteurs - a.visiteurs).slice(0, 8);
  };

  return Response.json({
    lieuxDirect: lieux(direct),
    lieuxJour: lieux(jour),
    lieuxSemaine: lieux(lignes),
    direct: uniques(direct),
    pagesDirect,
    jour: { visiteurs: uniques(jour), pages: jour.length },
    semaine: { visiteurs: uniques(lignes), pages: lignes.length },
  });
}
