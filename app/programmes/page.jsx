import Link from 'next/link';
import { supabaseServeur } from '@/lib/supabase/server';
import { NIVEAUX, rangNiveau } from '@/lib/niveaux';
import { PROGRAMMES_OUVERTS } from '@/lib/acces';

export const metadata = { title: 'Programmes du CP au CM2' };

export default async function Programmes() {
  const supabase = await supabaseServeur();
  const { data: { user } } = await supabase.auth.getUser();
  const [{ data: programmes }, { data: acces }] = await Promise.all([
    supabase.from('programmes').select('id, niveau, titre, description, modules(titre, lecons(id))').eq('publie', true),
    user ? supabase.rpc('mes_programmes') : Promise.resolve({ data: [] }),
  ]);
  const ouverts = new Set((acces ?? []).map((a) => a.programme_id));
  const liste = [...(programmes ?? [])].sort((a, b) => rangNiveau(a.niveau) - rangNiveau(b.niveau));

  return (
    <main className="conteneur espace">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 720 }}>
        <h1 style={{ fontSize: 44 }}>Les <strong>programmes</strong>, du CP au CM2</h1>
        <p style={{ fontSize: 18 }}>Chaque programme suit l'année scolaire française de ton enfant. Il avance seul, étape par étape : une leçon à lire, puis un petit quiz pour valider l'étape et débloquer la suivante.</p>
      </div>
      {!liste.length && <p className="encart">Les programmes arrivent bientôt.</p>}
      <div className="grille" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))' }}>
        {liste.map((p) => {
          const n = NIVEAUX.find((x) => x.code === p.niveau);
          const nb = p.modules.reduce((t, m) => t + m.lecons.length, 0);
          return (
            <article key={p.id} className="carte" style={{ padding: 0, overflow: 'hidden', gap: 0 }}>
              <div style={{ background: n?.fond ?? 'var(--peche)', color: n?.texte ?? 'var(--titre)', padding: '28px 22px' }}>
                <p style={{ fontSize: 44, fontWeight: 800, lineHeight: 1 }}>{p.niveau ?? p.titre}</p>
                {n && <p style={{ fontSize: 14, fontWeight: 700 }}>{n.age}</p>}
              </div>
              <div style={{ padding: '20px 22px 24px', display: 'flex', flexDirection: 'column', gap: 10, flexGrow: 1 }}>
                {p.description && <p>{p.description}</p>}
                <p className="petit" style={{ fontWeight: 700, color: 'var(--titre)' }}>{p.modules.map((m) => m.titre.charAt(0) + m.titre.slice(1).toLowerCase()).join(' · ')}</p>
                <p className="petit">{nb} étape{nb > 1 ? 's' : ''}</p>
                <div style={{ marginTop: 'auto', paddingTop: 8 }}>
                  {ouverts.has(p.id) || PROGRAMMES_OUVERTS
                    ? <Link href={`/programmes/${p.id}`} className="bouton" style={{ display: 'block', textAlign: 'center' }}>{ouverts.has(p.id) ? 'Continuer' : 'Commencer'}</Link>
                    : <Link href={`/contact?sujet=${encodeURIComponent(p.titre)}`} className="bouton bouton-contour" style={{ display: 'block', textAlign: 'center' }}>Je suis intéressé·e</Link>}
                </div>
              </div>
            </article>
          );
        })}
      </div>
      <div className="encart ligne-admin" style={{ background: 'var(--peche)' }}>
        <p style={{ color: 'var(--titre)' }}>Tu ne sais pas quel niveau choisir ? Écris-moi : je t'aide à trouver le programme qui correspond à ton enfant.</p>
        <Link href="/contact" className="bouton">Me contacter</Link>
      </div>
    </main>
  );
}
