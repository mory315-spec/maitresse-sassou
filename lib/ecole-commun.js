// Données et outils partagés (serveur et navigateur)
export const AVATARS = ['renard', 'chouette', 'chat', 'chien'];
export const NOMS_AVATARS = { renard: 'Le renard', chouette: 'La chouette', chat: 'Le chat', chien: 'Le chien' };

export const MATIERES = {
  'FRANÇAIS': { nom: 'Français', court: 'Français', couleur: '#E7957F', clair: '#FBE4DC', icone: 'livre' },
  'MATHÉMATIQUES': { nom: 'Mathématiques', court: 'Maths', couleur: '#EFC56A', clair: '#FBEFD2', icone: 'calcul' },
  'ANGLAIS': { nom: 'Anglais', court: 'Anglais', couleur: '#9CC9B6', clair: '#E1F0E9', icone: 'langue' },
  'QUESTIONNER LE MONDE': { nom: 'Questionner le monde', court: 'Le monde', couleur: '#A9C7DD', clair: '#E3EEF6', icone: 'monde' },
};
export const matiere = (titre) => MATIERES[titre] ?? { nom: titre.charAt(0) + titre.slice(1).toLowerCase(), court: titre, couleur: '#CFE3D8', clair: '#EEF6F1', icone: 'livre' };

// « Lecture · Lire à voix haute » → { branche: 'Lecture', titre: 'Lire à voix haute' }
export function decouperTitre(titre) {
  const i = titre.indexOf(' · ');
  return i > 0 ? { branche: titre.slice(0, i), titre: titre.slice(i + 3) } : { branche: null, titre };
}

// Découpe le texte d'une leçon en parties : introduction, sections, exemples, « je retiens »
export function decouperLecon(texte) {
  const res = { intro: [], sections: [], exemples: [], retenir: [] };
  let cible = null; // null = intro, objet section, 'exemples'
  let para = [];
  const fermer = () => {
    if (!para.length) return;
    const v = para.join(' ');
    if (cible === 'exemples') res.exemples.push(v);
    else if (cible) cible.blocs.push({ t: 'p', v });
    else res.intro.push(v);
    para = [];
  };
  for (const brut of String(texte ?? '').split('\n')) {
    const l = brut.trim();
    if (!l) { fermer(); continue; }
    if (l.startsWith('## ')) {
      fermer();
      const titre = l.slice(3).trim();
      if (/^exemples?$/i.test(titre)) cible = 'exemples';
      else { cible = { titre, blocs: [] }; res.sections.push(cible); }
      continue;
    }
    if (l.startsWith('> ')) { fermer(); res.retenir.push(l.slice(2)); continue; }
    if (l.startsWith('- ')) {
      fermer();
      if (cible === 'exemples') res.exemples.push(l.slice(2));
      else if (cible) { const der = cible.blocs.at(-1); if (der?.t === 'ul') der.v.push(l.slice(2)); else cible.blocs.push({ t: 'ul', v: [l.slice(2)] }); }
      else res.intro.push(l.slice(2));
      continue;
    }
    para.push(l);
  }
  fermer();
  return res;
}
