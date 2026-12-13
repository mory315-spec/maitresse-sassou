import { Fragment } from 'react';
import Link from 'next/link';
import { NIVEAUX } from '@/lib/niveaux';
import { LIVRETS, couverture, apercu, prixLivret, titreCourt } from '@/lib/livrets';
import { COULEURS, FONDS } from '@/lib/site/defauts';

// Sections de la refonte SassouSchool (maquette « SassouSchool.pdf »)
export function Gras({ texte = '' }) {
  return String(texte).split(/\*\*(.+?)\*\*/g).map((m, i) => (i % 2 ? <strong key={i}>{m}</strong> : m));
}
const paragraphes = (t = '') => String(t).split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
const lignes = (t = '') => String(t).split('\n').map((x) => x.trim()).filter(Boolean);
const fond = (r, defaut = 'transparent') => (r?.fond && r.fond !== 'aucun' ? FONDS[r.fond]?.css : null) ?? defaut;
const couleur = (c) => COULEURS[c]?.css ?? COULEURS.vert.css;
const externe = (l = '') => /^(https?:|mailto:|tel:)/.test(l);
function Lien({ href = '/', children, ...p }) {
  if (externe(href) || String(href).startsWith('#')) return <a href={href} {...p}>{children}</a>;
  return <Link href={href || '/'} {...p}>{children}</Link>;
}
const Section = ({ r, children, className = '', id }) => (
  <section id={id || r?.ancre || undefined} className={`r-section ${className}`} style={{ background: fond(r) }}>
    <div className="r-conteneur">{children}</div>
  </section>
);
const Titre = ({ H = 'h2', texte, className = '' }) => texte ? <H className={`r-titre ${className}`}><Gras texte={texte} /></H> : null;

// 1. Bannière principale avec photo et bandeau de chiffres
export function Heros2({ r, donnees, H = 'h1' }) {
  const chiffres = lignes(r.chiffres).map((x) => x.replace(/\{lecons\}/g, donnees.totalLecons ? String(donnees.totalLecons) : '')).filter((x) => !/^\s*leçons/.test(x));
  return (
    <>
      <section className="r-heros">
        <span className="r-deco r-deco-jaune" aria-hidden="true" />
        <span className="r-deco r-deco-corail" aria-hidden="true" />
        <div className="r-conteneur r-heros-grille">
          <div className="r-heros-texte">
            {r.surtitre && <p className="r-surtitre">{r.surtitre}</p>}
            <H className="r-heros-titre"><Gras texte={r.titre} /></H>
            {paragraphes(r.texte).map((p, i) => <p key={i} className={i ? 'r-heros-p2' : 'r-heros-p1'}>{p}</p>)}
            <div className="r-boutons">
              {r.bouton1_texte && <Lien href={r.bouton1_lien} className="r-bouton">{r.bouton1_texte}</Lien>}
              {r.bouton2_texte && <Lien href={r.bouton2_lien} className="r-bouton r-bouton-contour">{r.bouton2_texte}</Lien>}
            </div>
          </div>
          {r.image && (
            <div className="r-heros-image">
              <span className="r-deco r-deco-menthe" aria-hidden="true" />
              <img src={r.image} alt={r.image_alt || ''} width="401" height="501" fetchPriority="high" />
            </div>
          )}
        </div>
      </section>
      {chiffres.length > 0 && (
        <div className="r-chiffres">
          <div className="r-conteneur r-chiffres-ligne">
            {chiffres.map((c, i) => <Fragment key={i}>{i > 0 && <span className="r-etoile" aria-hidden="true">✦</span>}<span className="r-chiffre"><Gras texte={c} /></span></Fragment>)}
          </div>
        </div>
      )}
    </>
  );
}

// 2. Cartes à bandeau (matières, parcours…)
export function Matieres({ r, blocs, H = 'h2' }) {
  return (
    <Section r={r}>
      <Titre H={H} texte={r.titre} />
      {r.sous_titre && <p className="r-sous-titre">{r.sous_titre}</p>}
      <div className={`r-cartes r-col-${r.colonnes || 3}`}>
        {blocs.map((b) => (
          <article key={b.id} className="r-carte r-carte-bandeau" style={{ '--bandeau': couleur(b.couleur) }}>
            <div className="r-carte-tete"><h3>{b.titre}</h3>{b.glyphe && <span className="r-glyphe" aria-hidden="true">{b.glyphe}</span>}</div>
            {b.texte && <p>{b.texte}</p>}
            {b.badge && <span className="r-badge">{b.badge}</span>}
          </article>
        ))}
      </div>
    </Section>
  );
}

// 3. Étapes numérotées
export function Etapes({ r, blocs, H = 'h2' }) {
  return (
    <Section r={r}>
      <Titre H={H} texte={r.titre} />
      <ol className="r-etapes">
        {blocs.map((b, i) => (
          <li key={b.id}>
            <span className="r-numero" style={{ background: couleur(b.couleur) }}>{String(i + 1).padStart(2, '0')}</span>
            <h3>{b.titre}</h3>
            <p>{b.texte}</p>
          </li>
        ))}
      </ol>
      {r.lien_texte && <p className="r-centre"><Lien href={r.lien} className="r-lien">{r.lien_texte}</Lien></p>}
    </Section>
  );
}

// 4. Programmes par classe (chiffres calculés)
export function Niveaux({ r, donnees, H = 'h2' }) {
  const stats = donnees.niveaux ?? {};
  return (
    <Section r={r}>
      <Titre H={H} texte={r.titre} />
      {r.sous_titre && <p className="r-sous-titre">{r.sous_titre}</p>}
      <div className="r-niveaux">
        {NIVEAUX.map((n) => {
          const st = stats[n.code];
          return (
            <Link key={n.code} href={st?.id ? `/programmes/${st.id}` : '/programmes'} className="r-niveau">
              <span className="r-niveau-tete" style={{ background: n.fond, color: n.texte }}><strong>{n.code}</strong><span>{n.age.replace('-', '–').replace(' ans', ' ans')}</span></span>
              <span className="r-niveau-corps">
                {st && <strong className="r-niveau-chiffres">{st.lecons} leçons · {st.matieres} matières</strong>}
                {r[`desc_${n.code}`] && <span className="r-niveau-texte">{r[`desc_${n.code}`]}</span>}
                <span className="r-lien">{r.lien_texte || 'Voir le programme →'}</span>
              </span>
              <span className="r-niveau-mobile"><strong>{n.code}</strong>{st && <span>{st.lecons} leçons</span>}<span aria-hidden="true">→</span></span>
            </Link>
          );
        })}
      </div>
    </Section>
  );
}

// 5. Aperçu d'un quiz (visuel de la plateforme)
export function CarteQuiz({ r }) {
  return (
    <div className="r-appareil" aria-hidden="true">
      <div className="r-quiz">
        <div className="r-quiz-tete"><strong>{r.matiere}</strong><span>{r.compteur}</span></div>
        <div className="r-quiz-barre"><span /></div>
        <p className="r-quiz-consigne">{r.consigne}</p>
        <p className="r-quiz-question">{r.question}</p>
        <div className="r-quiz-choix">{lignes(r.choix).map((c) => <span key={c} className={c === r.bonne ? 'bonne' : ''}>{c}</span>)}</div>
        {r.message && <p className="r-quiz-message">{r.message}</p>}
      </div>
    </div>
  );
}
export function ApercuQuiz({ r, H = 'h2' }) {
  return (
    <Section r={r} className="r-apercu">
      <div className="r-deux">
        <div className="r-apercu-texte">
          {r.surtitre && <p className="r-surtitre">{r.surtitre}</p>}
          <Titre H={H} texte={r.titre} className="r-gauche" />
          {r.texte && <p className="r-texte">{r.texte}</p>}
          {r.bouton1_texte && <Lien href={r.bouton1_lien} className="r-bouton">{r.bouton1_texte}</Lien>}
        </div>
        <CarteQuiz r={r} />
      </div>
    </Section>
  );
}

// 6. Avantages (coches)
export function Avantages({ r, blocs, H = 'h2' }) {
  return (
    <Section r={r}>
      <Titre H={H} texte={r.titre} />
      <ul className="r-avantages">
        {blocs.map((b) => <li key={b.id}><h3><span aria-hidden="true">✓</span>{b.titre}</h3><p>{b.texte}</p></li>)}
      </ul>
    </Section>
  );
}

// 7. Sélection de livrets
export function BoutiqueSelection({ r, H = 'h2' }) {
  const choix = lignes(r.livrets).map((s) => LIVRETS.find((l) => l.slug === s)).filter(Boolean).slice(0, 3);
  return (
    <Section r={r}>
      <div className="r-boutique">
        <div className="r-boutique-texte">
          {r.surtitre && <p className="r-surtitre">{r.surtitre}</p>}
          <Titre H={H} texte={r.titre} className="r-gauche" />
          {r.texte && <p className="r-texte">{r.texte}</p>}
          {r.bouton1_texte && <Lien href={r.bouton1_lien} className="r-bouton">{r.bouton1_texte}</Lien>}
          {r.lien_texte && <Lien href={r.lien === 'apercu' && choix[0] ? apercu(choix[0]) : r.lien} className="r-lien" {...(r.lien === 'apercu' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{r.lien_texte}</Lien>}
        </div>
        <div className="r-livrets">
          {choix.map((l) => (
            <Link key={l.slug} href={`/boutique?niveau=${l.niveau}`} className="r-livret">
              <img src={couverture(l)} alt={`Couverture : ${l.titre}`} width="100" height="141" loading="lazy" />
              <strong>{l.matiere}</strong>
              <span>{l.niveau} · {titreCourt(l.titre)}</span>
              <b>{prixLivret(l.prixCentimes)}</b>
            </Link>
          ))}
        </div>
      </div>
    </Section>
  );
}

// 8. Présentation (photo + texte)
export function Presentation({ r, H = 'h2' }) {
  return (
    <Section r={r}>
      <div className={`r-presentation ${r.forme === 'arche' ? 'arche' : 'rond'}`}>
        {r.image && <img src={r.image} alt="" loading="lazy" />}
        <div>
          <Titre H={H} texte={r.titre} className="r-gauche" />
          {r.sous_titre && <p className="r-presentation-sous">{r.sous_titre}</p>}
          {paragraphes(r.texte).map((p, i) => <p key={i} className="r-texte">{p}</p>)}
          {r.citation && <p className="r-citation">{r.citation}</p>}
          {r.lien_texte && <Lien href={r.lien} className="r-lien">{r.lien_texte}</Lien>}
        </div>
      </div>
    </Section>
  );
}

// 9. Extraits d'avis réels
export function AvisExtraits({ r, blocs, donnees, H = 'h2' }) {
  const a = donnees.avisStats;
  return (
    <Section r={r} id="avis">
      <Titre H={H} texte={r.titre} />
      {a?.nb > 0 && <p className="r-sous-titre">{a.moyenne} / 5 sur {a.nb} avis de parents{r.precision ? ` · ${r.precision}` : ''}</p>}
      <div className="r-cartes r-col-3">
        {blocs.map((b) => (
          <figure key={b.id} className="r-carte r-avis">
            <figcaption><span className="r-etoiles" aria-label="5 étoiles sur 5">★★★★★</span><strong>{b.prenom}</strong></figcaption>
            <blockquote>« {b.extrait} »</blockquote>
          </figure>
        ))}
      </div>
      {r.lien_texte && <p className="r-centre"><Lien href={r.lien} className="r-lien" target="_blank" rel="noopener noreferrer">{r.lien_texte}</Lien></p>}
    </Section>
  );
}

// 10. Encart avec bouton
export function Encart({ r, H = 'h2' }) {
  return (
    <Section r={r} className={`r-encart-section ${r.taille === 'grand' ? 'grand' : ''}`}>
      <div className="r-encart">
        <div>
          {r.taille === 'grand' ? <Titre H={H} texte={r.titre} className="r-gauche" /> : <H className="r-encart-titre"><Gras texte={r.titre} /></H>}
          {r.texte && <p className="r-texte">{r.texte}</p>}
        </div>
        {r.bouton1_texte && <Lien href={r.bouton1_lien} className={`r-bouton ${r.bouton1_style === 'plein' ? '' : 'r-bouton-contour'}`}>{r.bouton1_texte}</Lien>}
      </div>
    </Section>
  );
}

// 11. Cartes illustrées
export function CartesImage({ r, blocs }) {
  return (
    <Section r={r}>
      <div className="r-cartes r-col-4">
        {blocs.map((b) => (
          <article key={b.id} className="r-carte r-carte-bandeau r-carte-image" style={{ '--bandeau': couleur(b.couleur) }}>
            {b.image && <img src={b.image} alt="" loading="lazy" />}
            <h3>{b.titre}</h3>
            {b.texte && <p>{b.texte}</p>}
          </article>
        ))}
      </div>
    </Section>
  );
}

// 12. FAQ en accordéons
export function Faq2({ r, blocs, H = 'h2' }) {
  return (
    <Section r={r} id="faq">
      <Titre H={H} texte={r.titre} />
      <div className={`r-faq ${String(r.colonnes) === '1' ? 'une' : ''}`}>
        {blocs.map((q) => (
          <details key={q.id} className="r-faq-q">
            <summary>{q.question}<span aria-hidden="true">+</span></summary>
            <p>{q.reponse}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}

// 13. Appel final
export function AppelFinal({ r, blocs, H = 'h2' }) {
  return (
    <Section r={r} className="r-appel">
      <Titre H={H} texte={r.titre} />
      {r.texte && <p className="r-sous-titre">{r.texte}</p>}
      <div className="r-boutons r-centre-flex">
        {blocs.map((b) => <Lien key={b.id} href={b.lien} className={`r-bouton ${b.style === 'contour' ? 'r-bouton-contour' : ''}`}>{b.texte}</Lien>)}
      </div>
    </Section>
  );
}

// En-tête de page centré
export function Bandeau2({ r, blocs = [], H = 'h1' }) {
  return (
    <Section r={r} className="r-bandeau">
      {r.surtitre && <p className="r-surtitre r-centre">{r.surtitre}</p>}
      <Titre H={H} texte={r.titre} />
      {r.texte && <p className="r-sous-titre">{r.texte}</p>}
      {blocs.length > 0 && <div className="r-boutons r-centre-flex">{blocs.map((b) => <Lien key={b.id} href={b.lien} className={`r-bouton ${b.style === 'contour' ? 'r-bouton-contour' : ''}`}>{b.texte}</Lien>)}</div>}
    </Section>
  );
}
