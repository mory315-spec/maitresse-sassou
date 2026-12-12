import { notFound } from 'next/navigation';
import { enfantActif, suiviEnfant, matiere } from '@/lib/ecole';
import { decouperTitre, decouperLecon } from '@/lib/ecole-commun';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { melanger } from '@/lib/parcours';
import LecteurLecon from '@/components/ecole/LecteurLecon';

export const metadata = { title: 'Leçon' };

export default async function Lecon({ params }) {
  const { id } = await params;
  const { parent, enfant } = await enfantActif();
  const s = await suiviEnfant(enfant, parent.profil?.fuseau || 'Asia/Dubai');
  const { data: lecon } = await supabaseAdmin().from('lecons').select('id, titre, texte, quiz, module_id, modules(titre, programmes(publie))').eq('id', id).maybeSingle();
  if (!lecon || !lecon.modules?.programmes?.publie) notFound();

  const m = matiere(lecon.modules.titre);
  const dansProgramme = s.lecons.find((l) => l.id === id);
  const index = s.lecons.findIndex((l) => l.id === id);
  const suivante = index >= 0 ? s.lecons.slice(index + 1).find((l) => s.statut(l) !== 'termine') ?? s.lecons[index + 1] : null;
  const questions = (lecon.quiz ?? []).map((q, i) => ({
    question: q.question,
    choix: q.mauvaises?.length ? melanger([q.bonne, ...q.mauvaises], `${lecon.id}-${i}`) : null,
  }));
  const t = decouperTitre(lecon.titre);
  const avancement = s.statut({ id }) === 'encours' ? s.pourcentLecon({ id }) : 0;

  return (
    <LecteurLecon
      enfantId={enfant.id}
      lecon={{ id: lecon.id, titre: t.titre, branche: t.branche, numero: dansProgramme?.numero ?? null, contenu: decouperLecon(lecon.texte) }}
      m={{ nom: m.nom, couleur: m.couleur, icone: m.icone, moduleId: lecon.module_id }}
      questions={questions}
      dejaTerminee={s.statut({ id }) === 'termine'}
      reprise={avancement}
      suivante={suivante ? { id: suivante.id, titre: decouperTitre(suivante.titre).titre } : null}
    />
  );
}
