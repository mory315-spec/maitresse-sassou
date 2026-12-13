import Link from 'next/link';
import { NIVEAUX } from '@/lib/niveaux';
import TrustpilotAvis from '@/components/TrustpilotAvis';
import AvisCarrousel from '@/components/AvisCarrousel';
import { COULEURS, FONDS, TEINTES } from '@/lib/site/defauts';
import { Heros2, Matieres, Etapes, Niveaux, ApercuQuiz, Avantages, BoutiqueSelection, Presentation, AvisExtraits, Encart, CartesImage, Faq2, AppelFinal, Bandeau2 } from '@/components/site/RenduRefonte';

// Texte avec **mots en gras** (ou soulignés dans la section Accompagnements)
export function Gras({ texte = '', balise: B = 'strong' }) {
  return String(texte).split(/\*\*(.+?)\*\*/g).map((m, i) => (i % 2 ? <B key={i}>{m}</B> : m));
}
const paragraphes = (t = '') => String(t).split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
const couleur = (c) => COULEURS[c]?.css ?? COULEURS.vert.css;
const fond = (r) => FONDS[r?.fond]?.css ?? 'transparent';
const externe = (l = '') => /^(https?:|mailto:|tel:)/.test(l);

function Lien({ href = '/', children, ...p }) {
  return externe(href) ? <a href={href} {...p}>{children}</a> : <Link href={href || '/'} {...p}>{children}</Link>;
}

const SVG = ({ children, taille = 30 }) => <svg width={taille} height={taille} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>;
export const DESSINS = {
  crayon: <><path d="M11 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-6" /><path d="M18.4 2.6a2 2 0 0 1 2.9 2.9L12 14.8 8 16l1.2-4z" /></>,
  livre: <><path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z" /><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z" /></>,
  toque: <><path d="M22 10 12 5 2 10l10 5 10-5z" /><path d="M6 12v5c3 2 9 2 12 0v-5" /></>,
  casque: <><path d="M3 14v-2a9 9 0 0 1 18 0v2" /><path d="M21 15a2 2 0 0 1-2 2h-1v-6h1a2 2 0 0 1 2 2z" /><path d="M3 15a2 2 0 0 0 2 2h1v-6H5a2 2 0 0 0-2 2z" /><path d="M18 17v1a3 3 0 0 1-3 3h-2" /></>,
  etoile: <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></>,
  calcul: <><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M8 7h8M8 12h2M14 12h2M8 16h2M14 16h2" /></>,
  coeur: <path d="M12 20s-7-4.4-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.6-9 9-9 9z" />,
  telephone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />,
};
export const Dessin = ({ nom, taille }) => <SVG taille={taille}>{DESSINS[nom] ?? DESSINS.etoile}</SVG>;

function Heros({ r }) {
  return (
    <section className="conteneur" style={{ position: 'relative', padding: '64px 32px 96px', display: 'flex', flexWrap: 'wrap', gap: 56, alignItems: 'center', background: fond(r) }}>
      <div style={{ flex: '999 1 480px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 24 }}>
        {r.surtitre && <p className="surtitre">{r.surtitre}</p>}
        <h1 style={{ fontSize: 'clamp(36px, 5vw, 52px)' }}><Gras texte={r.titre} /></h1>
        {r.texte && <p style={{ fontSize: 19, maxWidth: 560 }}>{r.texte}</p>}
        <div className="heros-boutons">
          {r.bouton1_texte && <Lien href={r.bouton1_lien} className="bouton heros-bouton"><Dessin nom="toque" taille={22} />{r.bouton1_texte}<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg></Lien>}
          {r.bouton2_texte && <Lien href={r.bouton2_lien} className="bouton bouton-contour heros-bouton heros-appel"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" /></svg>{r.bouton2_texte}</Lien>}
        </div>
      </div>
      {r.image && (
        <div style={{ flex: '1 1 320px', display: 'flex', justifyContent: 'center' }}>
          <div style={{ width: 400, maxWidth: '100%', aspectRatio: '4 / 5', borderRadius: '200px 200px 24px 24px', overflow: 'hidden' }}>
            <img src={r.image} alt={r.image_alt || ''} style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        </div>
      )}
    </section>
  );
}

function Cartes({ r, blocs, H = 'h2' }) {
  const bandeau = r.bandeau !== false;
  const sombre = FONDS[r.fond]?.sombre;
  return (
    <section className="section" style={{ position: 'relative', background: fond(r), color: sombre ? '#fff' : undefined }}>
      <div className="conteneur" style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
        {(r.titre || r.sous_titre) && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'center', textAlign: 'center' }}>
            {r.titre && <H className="section-titre" style={sombre ? { color: '#fff' } : undefined}><Gras texte={r.titre} /></H>}
            {r.sous_titre && <p style={{ fontSize: 18, color: sombre ? '#fff' : 'var(--titre)', maxWidth: 760 }}>{r.sous_titre}</p>}
          </div>
        )}
        <div className="grille">
          {blocs.map((b) => (
            <div key={b.id} id={b.ancre || undefined} className="carte" style={{ background: r.fond === 'peche' ? 'var(--fond)' : undefined, borderTop: bandeau ? `8px solid ${couleur(b.couleur)}` : undefined }}>
              {b.emoji && (/^\d+$/.test(b.emoji) ? <span className="ecole-numero">{b.emoji}</span> : <span style={{ fontSize: 30 }} aria-hidden="true">{b.emoji}</span>)}
              {b.surtitre && <p className="surtitre">{b.surtitre}</p>}
              {b.titre && <h3>{b.titre}</h3>}
              {b.prix && <p className="offre-prix" style={{ fontSize: 24 }}>{b.prix}</p>}
              {b.texte && <p>{b.texte}</p>}
              {b.points && <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 1.8 }}>{String(b.points).split('\n').filter((x) => x.trim()).map((x, i) => <li key={i}>{x}</li>)}</ul>}
              {b.bouton_texte && <Lien href={b.bouton_lien} className={`bouton ${b.bouton_style === 'contour' ? 'bouton-contour' : ''}`} style={{ marginTop: 'auto', alignSelf: 'flex-start' }}>{b.bouton_texte}</Lien>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Bandeau({ r, blocs, donnees, H = 'h2' }) {
  const sombre = FONDS[r.fond]?.sombre;
  const centre = r.alignement === 'centre';
  const points = String(r.points || '').split('\n').map((x) => x.trim()).filter(Boolean)
    .map((x) => x.replace(/\{lecons\}/g, donnees.totalLecons ? String(donnees.totalLecons) : '')).filter((x) => !/\*\*\s*\*\*/.test(x));
  return (
    <section style={{ background: fond(r), color: sombre ? '#fff' : undefined }}>
      <div className="conteneur" style={{ padding: '56px 32px 60px', display: 'flex', flexDirection: 'column', gap: 18, alignItems: centre ? 'center' : 'flex-start', textAlign: centre ? 'center' : 'left' }}>
        {r.surtitre && <p className="surtitre" style={sombre ? { color: 'inherit', opacity: 0.85 } : undefined}>{r.surtitre}</p>}
        <H style={{ fontSize: 'clamp(32px, 5vw, 48px)', color: sombre ? '#fff' : undefined }}><Gras texte={r.titre} /></H>
        {r.texte && <p style={{ fontSize: 19, maxWidth: 680, color: sombre ? '#fff' : undefined }}>{r.texte}</p>}
        {points.length > 0 && <div className="ecole-chiffres">{points.map((x, i) => <span key={i}><Gras texte={x} /></span>)}</div>}
        {blocs.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: centre ? 'center' : 'flex-start' }}>
            {blocs.map((b) => <Lien key={b.id} href={b.lien} className={`bouton ${b.style === 'contour' ? (sombre ? '' : 'bouton-contour') : (sombre ? 'bouton-clair' : '')}`} style={sombre && b.style === 'contour' ? { border: '2px solid #fff' } : undefined}>{b.texte}</Lien>)}
          </div>
        )}
      </div>
    </section>
  );
}

const lignes = (t = '') => String(t).split('\n').map((x) => x.trim()).filter(Boolean);
function ServicesDetail({ r, blocs }) {
  return (
    <section style={{ background: fond(r) }}>
      <div className="conteneur section" style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
        {blocs.map((s) => (
          <article key={s.id} id={s.ancre || undefined} className="carte service-detail" style={{ borderTop: `8px solid ${couleur(s.couleur)}`, scrollMarginTop: 90 }}>
            <h2 style={{ fontSize: 28 }}>{s.titre}</h2>
            {s.intro && <p style={{ fontSize: 18 }}>{s.intro}</p>}
            <div className="service-colonnes">
              <div><h3>{r.titre_pour_qui || 'Pour qui ?'}</h3><ul>{lignes(s.pour_qui).map((x, i) => <li key={i}>{x}</li>)}</ul></div>
              <div><h3>{r.titre_contenu || 'Ce que nous travaillons'}</h3><ul>{lignes(s.contenu).map((x, i) => <li key={i}>{x}</li>)}</ul></div>
            </div>
            {s.bouton_texte && <Lien href={s.bouton_lien} className="bouton" style={{ alignSelf: 'flex-start' }}>{s.bouton_texte}</Lien>}
          </article>
        ))}
      </div>
    </section>
  );
}

function ContenuPage({ donnees }) {
  return donnees.contenu ?? <div className="conteneur" style={{ padding: 32 }}><p className="encart">Contenu automatique de la page</p></div>;
}

const FORMES = { rond: { borderRadius: '50%', aspectRatio: '1 / 1' }, arrondi: { borderRadius: 24, aspectRatio: '4 / 3' }, arche: { borderRadius: '200px 200px 24px 24px', aspectRatio: '4 / 5' } };
function TexteImage({ r, H = 'h2' }) {
  const image = r.image && (
    <div style={{ flex: '1 1 300px', display: 'flex', justifyContent: 'center', order: r.position === 'droite' ? 2 : 0 }}>
      <img src={r.image} alt="" loading="lazy" style={{ display: 'block', width: 360, maxWidth: '100%', objectFit: 'cover', ...(FORMES[r.forme] ?? FORMES.rond) }} />
    </div>
  );
  return (
    <section style={{ background: fond(r) }}>
      <div className="conteneur section" style={{ position: 'relative', display: 'flex', flexWrap: 'wrap', gap: 56, alignItems: 'center' }}>
        {image}
        <div style={{ flex: '999 1 480px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 20, order: 1 }}>
          {r.surtitre && <p className="surtitre">{r.surtitre}</p>}
          <H style={{ fontSize: H === 'h1' ? 'clamp(32px, 5vw, 48px)' : 36 }}><Gras texte={r.titre} /></H>
          {paragraphes(r.texte).map((p, i) => <p key={i} style={{ fontSize: 18 }}>{p}</p>)}
          {r.bouton1_texte && <Lien href={r.bouton1_lien} className="bouton" style={{ alignSelf: 'flex-start' }}>{r.bouton1_texte}</Lien>}
        </div>
      </div>
    </section>
  );
}

function Accompagnements({ r, blocs }) {
  return (
    <section className="accomp" style={r.fond && r.fond !== 'aucun' ? { background: fond(r) } : undefined}>
      <div className="conteneur">
        {r.surtitre && <p className="accomp-surtitre">{r.surtitre}</p>}
        <h2 className="accomp-titre"><Gras texte={r.titre} balise="span" /></h2>
        {r.texte && <p className="accomp-intro">{r.texte}</p>}
        <div className="accomp-grille">
          {blocs.map((x) => {
            const t = TEINTES[x.teinte] ?? TEINTES.vert;
            return (
              <article key={x.id} className="accomp-carte">
                {x.image && <img src={x.image} alt="" width="314" height="196" />}
                <div className="accomp-tete">
                  <span className="accomp-icone" style={{ background: t.fond, color: '#fff' }}><Dessin nom={x.icone} /></span>
                  <h3>{x.titre}</h3>
                </div>
                <p>{x.texte}</p>
                {x.pastille && <span className="accomp-pastille" style={{ background: t.pastille, color: t.texte }}>{x.pastille}</span>}
                {x.bouton_texte && <Lien href={x.bouton_lien} className="accomp-bouton">{x.bouton_texte}</Lien>}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Avis({ r, donnees }) {
  const avis = donnees.avis ?? [];
  return (
    <section id="avis" className="section" style={{ position: 'relative', background: fond(r) }}>
      <div className="conteneur" style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'center', textAlign: 'center' }}>
          <h2 className="section-titre"><Gras texte={r.titre} /></h2>
          {r.afficher_note !== false && <p style={{ fontSize: 18, color: 'var(--titre)' }}>{avis.length ? <><strong>{(avis.reduce((t, a) => t + (a.note || 5), 0) / avis.length).toFixed(1).replace('.0', '').replace('.', ',')} / 5</strong> sur {donnees.nbAvis ?? avis.length} avis de parents</> : 'Les témoignages des parents'}</p>}
        </div>
        {r.afficher_trustpilot !== false && <TrustpilotAvis />}
        <AvisCarrousel avis={avis} />
      </div>
    </section>
  );
}

function Programmes({ r, donnees }) {
  const idNiveau = donnees.idNiveau ?? {};
  return (
    <section id="programmes" style={{ background: fond(r) }}>
      <div className="conteneur" style={{ position: 'relative', paddingTop: 96, paddingBottom: 96, display: 'flex', flexDirection: 'column', gap: 32 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center', textAlign: 'center' }}>
          <h2 className="section-titre"><Gras texte={r.titre} /></h2>
          {r.texte && <p style={{ fontSize: 18, maxWidth: 680 }}>{r.texte}</p>}
        </div>
        <div className="grille" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))' }}>
          {NIVEAUX.map((n) => (
            <Link key={n.code} href={idNiveau[n.code] ? `/programmes/${idNiveau[n.code]}` : '/programmes'} className="carte carte-lien" style={{ padding: 0, overflow: 'hidden', gap: 0 }}>
              <div style={{ background: n.fond, color: n.texte, padding: '24px 20px' }}>
                <p style={{ fontSize: 40, fontWeight: 800, lineHeight: 1 }}>{n.code}</p>
                <p style={{ fontSize: 14, fontWeight: 700 }}>{n.age}</p>
              </div>
              <div style={{ padding: '18px 20px 22px', display: 'flex', flexDirection: 'column', gap: 10, flexGrow: 1 }}>
                <p>{n.description}</p>
                <span style={{ marginTop: 'auto', fontWeight: 700, color: 'var(--vert)' }}>Voir le programme →</span>
              </div>
            </Link>
          ))}
        </div>
        {r.bouton1_texte && <div style={{ display: 'flex', justifyContent: 'center' }}><Lien href={r.bouton1_lien} className="bouton">{r.bouton1_texte}</Lien></div>}
      </div>
    </section>
  );
}

function Livrets({ r }) {
  const images = [r.image1, r.image2, r.image3].filter(Boolean);
  return (
    <section id="livrets" className="section" style={{ position: 'relative', background: fond(r) }}>
      <div className="conteneur livrets-accueil">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'flex-start' }}>
          <h2 style={{ fontSize: 36 }}><Gras texte={r.titre} /></h2>
          {r.texte && <p style={{ fontSize: 18 }}>{r.texte}</p>}
          {r.bouton1_texte && <Lien href={r.bouton1_lien} className="bouton">{r.bouton1_texte}</Lien>}
        </div>
        <Lien href={r.lien || '/boutique'} className="carte livrets-accueil-carte" aria-label={r.carte_titre || 'Voir les livrets'}>
          <div className="livrets-accueil-couvertures">
            {images.map((m, i) => <img key={i} src={m} alt="" width="683" height="1000" loading="lazy" />)}
          </div>
          {r.carte_titre && <h3>{r.carte_titre}</h3>}
          {r.carte_texte && <p className="petit">{r.carte_texte}</p>}
        </Lien>
      </div>
    </section>
  );
}

function Offres({ r, blocs }) {
  return (
    <section style={{ background: fond(r) }}>
      <div id="offres" className="conteneur section" style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 36 }}>
        <h2 className="section-titre"><Gras texte={r.titre} /></h2>
        <div className="grille offres-accueil">
          {blocs.map((b) => (
            <div key={b.id} className="carte" style={{ borderTop: `8px solid ${couleur(b.couleur)}` }}>
              <h3>{b.titre}</h3>
              {b.prix && <p className="offre-prix" style={b.prix.length > 8 ? { fontSize: 24 } : undefined}>{b.prix}</p>}
              {b.texte && <p>{b.texte}</p>}
              {b.bouton_texte && <Lien href={b.bouton_lien} className={`bouton ${b.bouton_style === 'contour' ? 'bouton-contour' : ''}`} style={{ marginTop: 'auto', alignSelf: 'flex-start' }}>{b.bouton_texte}</Lien>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq({ r, blocs }) {
  return (
    <section id="faq" className="section" style={{ position: 'relative', background: fond(r) }}>
      <div className="conteneur" style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
        <h2 className="section-titre"><Gras texte={r.titre} /></h2>
        <div className="faq-accueil">
          {blocs.map((q) => (
            <details key={q.id} className="carte faq-question">
              <summary>{q.question}</summary>
              <p>{q.reponse}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Appel({ r, blocs }) {
  return (
    <section className="section" style={{ position: 'relative', background: fond(r) }}>
      <div className="conteneur" style={{ maxWidth: 760, display: 'flex', flexDirection: 'column', gap: 20, alignItems: 'center', textAlign: 'center' }}>
        <h2 style={{ fontSize: 32 }}><Gras texte={r.titre} /></h2>
        {r.texte && <p style={{ fontSize: 18, color: 'var(--titre)' }}>{r.texte}</p>}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, justifyContent: 'center' }}>
          {blocs.map((b) => <Lien key={b.id} href={b.lien} className={`bouton ${b.style === 'contour' ? 'bouton-contour' : ''}`} style={b.style === 'contour' ? { borderColor: 'var(--titre)', color: 'var(--titre)' } : undefined}>{b.texte}</Lien>)}
        </div>
      </div>
    </section>
  );
}

function Texte({ r, H = 'h2' }) {
  const centre = r.alignement !== 'gauche';
  return (
    <section className="section" style={{ background: fond(r) }}>
      <div className="conteneur" style={{ maxWidth: 820, display: 'flex', flexDirection: 'column', gap: 18, alignItems: centre ? 'center' : 'flex-start', textAlign: centre ? 'center' : 'left' }}>
        {r.titre && <H className="section-titre"><Gras texte={r.titre} /></H>}
        {paragraphes(r.texte).map((p, i) => <p key={i} style={{ fontSize: 18 }}>{p}</p>)}
        {r.bouton1_texte && <Lien href={r.bouton1_lien} className="bouton">{r.bouton1_texte}</Lien>}
      </div>
    </section>
  );
}

function GrandeImage({ r }) {
  if (!r.image) return null;
  const img = <img src={r.image} alt={r.image_alt || ''} loading="lazy" style={{ display: 'block', width: '100%', height: 'auto', borderRadius: r.largeur === 'pleine' ? 0 : 24 }} />;
  return (
    <section style={{ padding: r.largeur === 'pleine' ? 0 : '48px 0' }}>
      <div className={r.largeur === 'pleine' ? '' : 'conteneur'}>{r.lien ? <Lien href={r.lien}>{img}</Lien> : img}</div>
    </section>
  );
}

const FaqAuto = (p) => (p.r?.colonnes ? <Faq2 {...p} /> : <Faq {...p} />);
const RENDUS = { heros2: Heros2, matieres: Matieres, etapes: Etapes, niveaux: Niveaux, apercu_quiz: ApercuQuiz, avantages: Avantages, boutique_selection: BoutiqueSelection, presentation: Presentation, avis_extraits: AvisExtraits, encart: Encart, cartes_image: CartesImage, entete_page: Bandeau2, appel_final: AppelFinal, bandeau: Bandeau, services_detail: ServicesDetail, contenu_page: ContenuPage, heros: Heros, cartes: Cartes, texte_image: TexteImage, accompagnements: Accompagnements, avis: Avis, programmes: Programmes, livrets: Livrets, offres: Offres, faq: FaqAuto, appel: Appel, texte: Texte, image: GrandeImage };

export default function RenduSections({ sections, donnees = {}, apercu = false, decor = false }) {
  const visibles = sections.filter((s) => s.visible !== false && RENDUS[s.type]);
  const premiere = visibles[0]?.id;
  return (
    <main style={{ position: 'relative', overflow: 'hidden' }}>
      {decor && visibles[0]?.type === 'heros' && <>
        <div aria-hidden="true" className="rond" style={{ top: -220, left: -140, width: 420, height: 420, background: 'var(--jaune)' }} />
        <div aria-hidden="true" className="rond" style={{ top: 520, right: -160, width: 360, height: 360, background: 'var(--corail)' }} />
        <div aria-hidden="true" className="rond" style={{ top: 280, left: '46%', width: 120, height: 120, background: 'var(--menthe)' }} />
      </>}
      {visibles.map((s) => {
        const R = RENDUS[s.type];
        return (
          <div key={s.id} data-section={s.id} className={apercu ? 'apercu-section' : undefined} style={{ position: 'relative' }}>
            <R r={s.reglages ?? {}} blocs={s.blocs ?? []} donnees={donnees} H={s.id === premiere && s.type !== 'heros' ? 'h1' : 'h2'} />
          </div>
        );
      })}
    </main>
  );
}
