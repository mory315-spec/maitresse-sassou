// Affiche le texte d'une leçon écrit avec une mise en forme très simple :
//   ## Sous-titre
//   - élément de liste
//   > À retenir (encadré jaune)
//   une ligne vide sépare les paragraphes
// Le texte est affiché comme du texte (aucun HTML interprété).
export default function TexteLecon({ texte }) {
  const blocs = [];
  let liste = null, retenir = null, para = [];
  const fermer = () => {
    if (para.length) { blocs.push({ t: 'p', v: para.join(' ') }); para = []; }
    if (liste) { blocs.push({ t: 'ul', v: liste }); liste = null; }
    if (retenir) { blocs.push({ t: 'retenir', v: retenir }); retenir = null; }
  };
  for (const brut of String(texte ?? '').split('\n')) {
    const l = brut.trim();
    if (!l) { fermer(); continue; }
    if (l.startsWith('## ')) { fermer(); blocs.push({ t: 'h3', v: l.slice(3) }); continue; }
    if (l.startsWith('- ')) { if (para.length || retenir) fermer(); (liste ??= []).push(l.slice(2)); continue; }
    if (l.startsWith('> ')) { if (para.length || liste) fermer(); (retenir ??= []).push(l.slice(2)); continue; }
    if (liste || retenir) fermer();
    para.push(l);
  }
  fermer();
  return blocs.map((b, i) => {
    if (b.t === 'h3') return <h3 key={i} className="lecon-sous-titre">{b.v}</h3>;
    if (b.t === 'ul') return <ul key={i} className="lecon-liste">{b.v.map((x, j) => <li key={j}>{x}</li>)}</ul>;
    if (b.t === 'retenir') return (
      <div key={i} className="lecon-retenir"><strong>À retenir</strong>{b.v.map((x, j) => <p key={j}>{x}</p>)}</div>
    );
    return <p key={i} className="lecon-para">{b.v}</p>;
  });
}
