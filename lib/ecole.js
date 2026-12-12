import 'server-only';
import { cache } from 'react';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { utilisateurConnecte } from '@/lib/supabase/server';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { NIVEAUX } from '@/lib/niveaux';
import { jourLocal, lundiDe, localVersUtc } from '@/lib/temps';

export const COOKIE_ENFANT = 'ecole_enfant';
export { AVATARS, NOMS_AVATARS, MATIERES, matiere, decouperTitre } from '@/lib/ecole-commun';
import { matiere } from '@/lib/ecole-commun';

export const niveauInfo = (code) => NIVEAUX.find((n) => n.code === code) ?? null;

// Le parent connecté et ses enfants ; redirige vers la connexion sinon
export const parentConnecte = cache(async () => {
  const moi = await utilisateurConnecte();
  if (!moi) redirect('/connexion?suite=/ecole');
  const { data: enfants } = await supabaseAdmin().from('enfants')
    .select('id, prenom, niveau, avatar, objectif_semaine, cree_le').eq('parent_id', moi.user.id).order('cree_le');
  return { ...moi, enfants: enfants ?? [] };
});

// L'enfant actif (choisi dans le cookie), ou redirection vers le choix
export async function enfantActif({ obligatoire = true } = {}) {
  const parent = await parentConnecte();
  const store = await cookies();
  const id = store.get(COOKIE_ENFANT)?.value;
  const enfant = parent.enfants.find((e) => e.id === id) ?? (parent.enfants.length === 1 ? parent.enfants[0] : null);
  if (!enfant && obligatoire) redirect('/ecole/choisir');
  return { parent, enfant };
}

// Vérifie qu'un enfant appartient bien au parent connecté (pour les actions)
export async function verifierEnfant(enfantId) {
  const moi = await utilisateurConnecte();
  if (!moi) return null;
  const { data } = await supabaseAdmin().from('enfants').select('id, prenom, niveau, avatar, objectif_semaine')
    .eq('id', enfantId).eq('parent_id', moi.user.id).maybeSingle();
  return data ? { ...data, fuseau: moi.profil?.fuseau || 'Asia/Dubai' } : null;
}

// Programme publié d'un niveau, modules et leçons triés
export const programmeDuNiveau = cache(async (niveau) => {
  if (!niveau) return null;
  const { data } = await supabaseAdmin().from('programmes')
    .select('id, niveau, titre, description, modules(id, titre, ordre, lecons(id, titre, ordre, quiz))')
    .eq('niveau', niveau).eq('publie', true).limit(1).maybeSingle();
  if (!data) return null;
  const modules = [...data.modules].sort((a, b) => a.ordre - b.ordre).map((m) => ({
    ...m,
    lecons: [...m.lecons].sort((a, b) => a.ordre - b.ordre).map((l, i) => ({ id: l.id, titre: l.titre, numero: i + 1, nbQuestions: (l.quiz ?? []).length, moduleId: m.id, module: m.titre })),
  }));
  return { ...data, modules, lecons: modules.flatMap((m) => m.lecons) };
});

// Toutes les données de suivi d'un enfant, calculées à partir de la base
export const suiviEnfant = cache(async (enfant, fuseau = 'Asia/Dubai') => {
  const db = supabaseAdmin();
  const programme = await programmeDuNiveau(enfant.niveau);
  const [{ data: faites }, { data: enCours }, { data: resultats }, { data: temps }] = await Promise.all([
    db.from('progression').select('lecon_id, score, terminee_le').eq('enfant_id', enfant.id),
    db.from('lecons_en_cours').select('lecon_id, etape, total, maj_le').eq('enfant_id', enfant.id).order('maj_le', { ascending: false }),
    db.from('resultats_quiz').select('lecon_id, justes, total, cree_le').eq('enfant_id', enfant.id).order('cree_le', { ascending: false }),
    db.from('temps_apprentissage').select('jour, secondes').eq('enfant_id', enfant.id),
  ]);
  const lecons = programme?.lecons ?? [];
  const idsProgramme = new Set(lecons.map((l) => l.id));
  const terminees = new Map((faites ?? []).filter((f) => idsProgramme.has(f.lecon_id)).map((f) => [f.lecon_id, f]));
  const avancement = new Map((enCours ?? []).map((e) => [e.lecon_id, e]));

  const statut = (l) => terminees.has(l.id) ? 'termine' : avancement.has(l.id) ? 'encours' : 'afaire';
  const pourcentLecon = (l) => terminees.has(l.id) ? 100 : avancement.has(l.id) ? Math.round((avancement.get(l.id).etape / Math.max(1, avancement.get(l.id).total)) * 100) : 0;

  const parMatiere = (programme?.modules ?? []).map((m) => {
    const nb = m.lecons.filter((l) => terminees.has(l.id)).length;
    return { id: m.id, titre: m.titre, ...matiere(m.titre), total: m.lecons.length, terminees: nb, pourcent: m.lecons.length ? Math.round((nb / m.lecons.length) * 100) : 0 };
  });
  const totalTerminees = terminees.size;
  const pourcentGeneral = lecons.length ? Math.round((totalTerminees / lecons.length) * 100) : 0;

  // Leçon à reprendre : la dernière commencée et pas finie, sinon la première pas encore faite
  const derniere = (enCours ?? []).map((e) => lecons.find((l) => l.id === e.lecon_id)).find((l) => l && !terminees.has(l.id))
    ?? lecons.find((l) => !terminees.has(l.id)) ?? null;
  const prochaines = lecons.filter((l) => !terminees.has(l.id) && l.id !== derniere?.id).slice(0, 4);

  // Semaine en cours (dans le fuseau du parent)
  const aujourdhui = jourLocal(new Date(), fuseau);
  const debutSemaine = localVersUtc(`${lundiDe(aujourdhui)}T00:00`, fuseau);
  const cetteSemaine = (d) => d && new Date(d) >= debutSemaine;
  const leconsSemaine = (faites ?? []).filter((f) => cetteSemaine(f.terminee_le)).length;
  const quizSemaine = (resultats ?? []).filter((r) => cetteSemaine(r.cree_le) && r.total > 0 && r.justes === r.total).length;
  const lundi = lundiDe(aujourdhui);
  const secondesSemaine = (temps ?? []).filter((t) => t.jour >= lundi).reduce((s, t) => s + t.secondes, 0);
  const joursActifs = new Set([
    ...(temps ?? []).filter((t) => t.jour >= lundi && t.secondes > 0).map((t) => t.jour),
    ...(faites ?? []).filter((f) => cetteSemaine(f.terminee_le)).map((f) => jourLocal(new Date(f.terminee_le), fuseau)),
  ]).size;

  // Résultats des quiz : premier essai de chaque leçon
  const premierEssai = new Map();
  for (const r of [...(resultats ?? [])].reverse()) if (!premierEssai.has(r.lecon_id)) premierEssai.set(r.lecon_id, r);
  const quizReussis = (resultats ?? []).filter((r) => r.total > 0 && r.justes === r.total).length;
  const aRevoir = lecons.filter((l) => premierEssai.has(l.id) && premierEssai.get(l.id).justes < premierEssai.get(l.id).total);
  const acquises = lecons.filter((l) => terminees.has(l.id) && !aRevoir.includes(l));

  // Dernière activité
  const dates = [...(faites ?? []).map((f) => f.terminee_le), ...(enCours ?? []).map((e) => e.maj_le), ...(resultats ?? []).map((r) => r.cree_le)].filter(Boolean).sort().reverse();
  const derniereActivite = dates[0] ?? null;

  // Réussites (badges) : toutes calculées à partir de données réelles
  const nbMatiere = (titre) => parMatiere.find((m) => m.titre === titre)?.terminees ?? 0;
  const badges = [
    { id: 'premier-pas', nom: 'Premier pas', detail: 'Terminer sa première leçon', icone: 'drapeau', couleur: '#9CC9B6', obtenu: totalTerminees >= 1 },
    { id: 'lecture', nom: 'Lecture', detail: 'Terminer 5 leçons de français', icone: 'livre', couleur: '#9CC9B6', obtenu: nbMatiere('FRANÇAIS') >= 5 },
    { id: 'calcul', nom: 'Calcul', detail: 'Terminer 5 leçons de mathématiques', icone: 'calcul', couleur: '#EFC56A', obtenu: nbMatiere('MATHÉMATIQUES') >= 5 },
    { id: 'regularite', nom: 'Régularité', detail: 'Apprendre 3 jours dans la même semaine', icone: 'calendrier', couleur: '#E7957F', obtenu: joursActifs >= 3 },
    { id: 'anglais', nom: 'Anglais', detail: "Terminer 5 leçons d'anglais", icone: 'langue', couleur: '#9CC9B6', obtenu: nbMatiere('ANGLAIS') >= 5 },
    { id: 'quiz-parfait', nom: 'Quiz parfait', detail: 'Réussir un quiz sans erreur du premier coup', icone: 'trophee', couleur: '#EFC56A', obtenu: [...premierEssai.values()].some((r) => r.total > 0 && r.justes === r.total) },
    { id: 'objectif', nom: 'Objectif atteint', detail: "Atteindre son objectif de la semaine", icone: 'etoile', couleur: '#E7957F', obtenu: leconsSemaine >= (enfant.objectif_semaine || 5) },
    { id: 'dix', nom: '10 leçons', detail: 'Terminer 10 leçons', icone: 'medaille', couleur: '#9CC9B6', obtenu: totalTerminees >= 10 },
    { id: 'vingt-cinq', nom: '25 leçons', detail: 'Terminer 25 leçons', icone: 'medaille', couleur: '#EFC56A', obtenu: totalTerminees >= 25 },
  ];

  return {
    programme, lecons, statut, pourcentLecon, parMatiere, totalTerminees, pourcentGeneral,
    derniere, prochaines, leconsSemaine, quizSemaine, secondesSemaine, joursActifs, quizReussis,
    resultats: resultats ?? [], aRevoir, acquises, derniereActivite, badges,
    reussites: badges.filter((b) => b.obtenu).length,
    objectif: enfant.objectif_semaine || 5,
  };
});

export function dureeTexte(secondes) {
  const min = Math.round(secondes / 60);
  if (min < 60) return `${min} min`;
  return `${Math.floor(min / 60)} h ${String(min % 60).padStart(2, '0')}`;
}

export function quandTexte(date, fuseau = 'Asia/Dubai') {
  if (!date) return 'Pas encore';
  const j = jourLocal(new Date(date), fuseau);
  const a = jourLocal(new Date(), fuseau);
  const hier = jourLocal(new Date(Date.now() - 86400000), fuseau);
  if (j === a) return "Aujourd'hui";
  if (j === hier) return 'Hier';
  return new Intl.DateTimeFormat('fr-FR', { timeZone: fuseau, day: 'numeric', month: 'long' }).format(new Date(date));
}
