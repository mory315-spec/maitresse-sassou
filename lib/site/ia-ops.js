// Opérations que l'assistant IA peut appliquer au brouillon de l'éditeur « Site Internet ».
// Appliquées côté navigateur : rien n'est publié tant que l'on n'a pas cliqué sur « Enregistrer ».
import { TYPES, sectionVide, blocVide, nouvelId, completerTheme } from '@/lib/site/defauts';

const CHAMPS_THEME = ['logo', 'couleurs', 'annonce', 'menu', 'bouton_appel', 'bouton_ecole', 'pied'];
const position = (liste, p) => Math.max(0, Math.min(liste.length, Number.isFinite(+p) ? +p : liste.length));

export function appliquerOperations(etat, cle, operations = []) {
  const n = JSON.parse(JSON.stringify(etat));
  const sections = n.pages[cle] ?? (n.pages[cle] = []);
  const trouver = (id) => sections.find((s) => s.id === id);
  const faits = [];
  for (const o of Array.isArray(operations) ? operations : []) {
    try {
      const s = o.section_id ? trouver(o.section_id) : null;
      switch (o.op) {
        case 'modifier': {
          if (!s || !TYPES[s.type]?.champs.some((c) => c.cle === o.champ)) break;
          s.reglages[o.champ] = o.valeur; faits.push(o); break;
        }
        case 'modifier_bloc': {
          const b = s?.blocs.find((x) => x.id === o.bloc_id);
          if (!b || !TYPES[s.type]?.bloc?.champs.some((c) => c.cle === o.champ)) break;
          b[o.champ] = o.valeur; faits.push(o); break;
        }
        case 'ajouter_section': {
          const t = TYPES[o.type];
          if (!t || t.fixe) break;
          const ns = sectionVide(o.type);
          Object.assign(ns.reglages, o.reglages ?? {});
          if (t.bloc && Array.isArray(o.blocs)) ns.blocs = o.blocs.map((b) => ({ ...blocVide(o.type), ...b, id: nouvelId('b') }));
          sections.splice(position(sections, o.position), 0, ns); faits.push(o); break;
        }
        case 'supprimer_section': {
          if (!s || TYPES[s.type]?.fixe) break;
          sections.splice(sections.indexOf(s), 1); faits.push(o); break;
        }
        case 'deplacer_section': {
          if (!s) break;
          sections.splice(sections.indexOf(s), 1);
          sections.splice(position(sections, o.position), 0, s); faits.push(o); break;
        }
        case 'masquer': case 'afficher': {
          if (!s) break;
          s.visible = o.op === 'afficher'; faits.push(o); break;
        }
        case 'ajouter_bloc': {
          if (!s || !TYPES[s.type]?.bloc) break;
          s.blocs.splice(position(s.blocs, o.position), 0, { ...blocVide(s.type), ...(o.bloc ?? {}), id: nouvelId('b') }); faits.push(o); break;
        }
        case 'supprimer_bloc': {
          if (!s) break;
          const i = s.blocs.findIndex((x) => x.id === o.bloc_id);
          if (i >= 0) { s.blocs.splice(i, 1); faits.push(o); } break;
        }
        case 'deplacer_bloc': {
          const i = s?.blocs.findIndex((x) => x.id === o.bloc_id) ?? -1;
          if (i < 0) break;
          const [b] = s.blocs.splice(i, 1);
          s.blocs.splice(position(s.blocs, o.position), 0, b); faits.push(o); break;
        }
        case 'theme': {
          const [racine, ...reste] = String(o.chemin || '').split('.');
          if (!CHAMPS_THEME.includes(racine)) break;
          if (!reste.length) n.theme[racine] = o.valeur;
          else {
            let x = n.theme[racine];
            for (const k of reste.slice(0, -1)) x = x?.[k];
            if (x && typeof x === 'object') x[reste[reste.length - 1]] = o.valeur; else break;
          }
          n.theme = completerTheme(n.theme); faits.push(o); break;
        }
        default: break;
      }
    } catch { /* opération ignorée */ }
  }
  return { etat: n, faits };
}

// Description compacte des types de sections, pour l'assistant
export function schemaPourIA() {
  return Object.entries(TYPES).map(([k, t]) => {
    const champs = t.champs.map((c) => `${c.cle}:${c.type}${c.options ? `(${Object.keys(c.options).join('|')})` : ''}`).join(', ');
    const bloc = t.bloc ? ` ; blocs « ${t.bloc.nom} » : ${t.bloc.champs.map((c) => `${c.cle}:${c.type}${c.options ? `(${Object.keys(c.options).join('|')})` : ''}`).join(', ')}` : '';
    return `- ${k} (${t.nom})${t.fixe ? ' [automatique, non supprimable]' : ''} : ${champs || 'aucun champ'}${bloc}`;
  }).join('\n');
}
