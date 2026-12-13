'use server';

import { utilisateurConnecte } from '@/lib/supabase/server';
import { PAGES, COULEURS, TEINTES, FONDS, ICONES, PAGES_SITE } from '@/lib/site/defauts';
import { schemaPourIA } from '@/lib/site/ia-ops';

const MODELE = 'claude-sonnet-5-5';

const OUTIL = {
  name: 'repondre',
  description: "Répond à l'utilisatrice et propose les modifications à appliquer au brouillon du site.",
  input_schema: {
    type: 'object',
    properties: {
      reponse: { type: 'string', description: 'Réponse courte en français, en tutoyant, qui dit ce qui a été modifié ou pose une question.' },
      operations: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            op: { type: 'string', enum: ['modifier', 'modifier_bloc', 'ajouter_section', 'supprimer_section', 'deplacer_section', 'masquer', 'afficher', 'ajouter_bloc', 'supprimer_bloc', 'deplacer_bloc', 'theme'] },
            section_id: { type: 'string' }, bloc_id: { type: 'string' }, champ: { type: 'string' },
            valeur: { description: 'Nouvelle valeur (texte, booléen, liste…)' },
            type: { type: 'string', description: 'Type de la section à ajouter' },
            position: { type: 'integer', description: 'Position (0 = en haut)' },
            reglages: { type: 'object' }, blocs: { type: 'array', items: { type: 'object' } }, bloc: { type: 'object' },
            chemin: { type: 'string', description: 'Pour op theme : ex. couleurs.vert, annonce.texte, menu, pied.liens1, logo' },
          },
          required: ['op'],
        },
      },
    },
    required: ['reponse', 'operations'],
  },
};

function consignes(cle, images) {
  return `Tu es l'assistant de l'éditeur « Site Internet » du site de Maîtresse Sassou (maîtresse en ligne pour enfants français expatriés, du CP au CM2).
L'utilisatrice te donne des instructions en français pour modifier la page « ${PAGES[cle].nom} » (${PAGES[cle].chemin}) ou le thème (menu, pied de page, couleurs, barre d'annonce).
Tu modifies UNIQUEMENT ce qui est demandé, avec l'outil « repondre » : une réponse courte + une liste d'opérations. Les modifications vont dans un brouillon : elle les voit dans l'aperçu et les publie elle-même avec « Enregistrer ».

Règles :
- Utilise les identifiants (id) exacts des sections et des blocs fournis. Ne touche pas aux autres champs.
- Dans les titres, **mots** = mots en gras. Le site tutoie les parents. Écris en bon français, sans faute.
- N'invente pas de faits (prix, chiffres, avis, diplômes) : si une information manque, demande-la dans « reponse » sans opération.
- Images : utilise seulement des adresses existantes (liste ci-dessous) ; sinon, dis-lui d'envoyer l'image avec le bouton « Changer ».
- Les sections « contenu_page » sont automatiques : tu peux les déplacer ou les masquer, pas les supprimer.
- Liens internes possibles : ${PAGES_SITE.join(', ')}.
- Si la demande est ambiguë ou concerne une autre page, explique-le et ne fais rien.

Types de sections et champs :
${schemaPourIA()}
Valeurs : couleur = ${Object.keys(COULEURS).join('|')} ; teinte = ${Object.keys(TEINTES).join('|')} ; fond = ${Object.keys(FONDS).join('|')} ; icone = ${Object.keys(ICONES).join('|')} ; lignes = texte avec un retour à la ligne par élément ; case = true/false.
Thème : couleurs.{fond,vert,titre,texte,corail,jaune,soleil,menthe,menthe_clair,peche} en #RRGGBB ; annonce.{visible,texte,lien,fond,couleur} ; menu = [{id,texte,lien,enfants:[{texte,lien}]}] ; bouton_appel/bouton_ecole.{visible,texte,lien} ; pied.{liens1,liens2:[{texte,lien}],texte} ; logo.
Images déjà disponibles : ${images.slice(0, 40).join(', ') || 'aucune'}.`;
}

export async function demanderIA({ cle, message, historique = [], sections, theme, images = [] }) {
  const moi = await utilisateurConnecte();
  if (moi?.profil?.role !== 'admin') return { erreur: 'Accès réservé.' };
  const cleApi = process.env.ANTHROPIC_API_KEY;
  if (!cleApi) return { erreur: "L'assistant n'est pas encore activé : la clé ANTHROPIC_API_KEY doit être ajoutée dans les secrets Cloudflare du site." };
  if (!PAGES[cle] || !String(message || '').trim()) return { erreur: 'Message vide.' };

  const contexte = `État actuel de la page « ${PAGES[cle].nom} » (JSON) :\n${JSON.stringify(sections)}\n\nThème actuel (JSON) :\n${JSON.stringify(theme)}`;
  const messages = [
    ...historique.slice(-10).map((m) => ({ role: m.role === 'ia' ? 'assistant' : 'user', content: String(m.texte).slice(0, 4000) })),
    { role: 'user', content: `${contexte}\n\nInstruction : ${String(message).slice(0, 4000)}` },
  ];
  // Les messages doivent alterner et commencer par l'utilisatrice
  while (messages.length && messages[0].role !== 'user') messages.shift();
  const propres = messages.reduce((acc, m) => { if (acc.length && acc[acc.length - 1].role === m.role) acc[acc.length - 1].content += `\n\n${m.content}`; else acc.push({ ...m }); return acc; }, []);

  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': cleApi, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({ model: process.env.ANTHROPIC_MODELE || MODELE, max_tokens: 8000, system: consignes(cle, images), tools: [OUTIL], tool_choice: { type: 'tool', name: 'repondre' }, messages: propres }),
    });
    if (!r.ok) {
      const t = await r.text();
      return { erreur: r.status === 401 ? 'La clé de l’assistant est refusée. Vérifie ANTHROPIC_API_KEY.' : `L’assistant n’a pas pu répondre (${r.status}). ${t.slice(0, 160)}` };
    }
    const d = await r.json();
    const outil = d.content?.find((c) => c.type === 'tool_use');
    if (!outil) return { reponse: d.content?.find((c) => c.type === 'text')?.text || 'Je n’ai pas compris, peux-tu reformuler ?', operations: [] };
    return { reponse: outil.input?.reponse ?? '', operations: Array.isArray(outil.input?.operations) ? outil.input.operations : [] };
  } catch {
    return { erreur: 'L’assistant ne répond pas pour le moment. Réessaie dans un instant.' };
  }
}
