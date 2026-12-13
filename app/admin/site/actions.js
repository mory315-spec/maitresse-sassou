'use server';

import { revalidatePath } from 'next/cache';
import { utilisateurConnecte } from '@/lib/supabase/server';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { PAGES, completerPageCle, completerTheme } from '@/lib/site/defauts';

async function admin() {
  const moi = await utilisateurConnecte();
  if (moi?.profil?.role !== 'admin') throw new Error('Accès réservé.');
  return moi;
}

// Publie les réglages du site (toutes les pages + thème) et garde une copie de la version précédente
export async function enregistrerSite(pages, theme) {
  try {
    const moi = await admin();
    const lignes = Object.keys(PAGES).filter((cle) => Array.isArray(pages?.[cle]))
      .map((cle) => ({ cle: cle === 'accueil' ? 'accueil' : `page:${cle}`, valeur: completerPageCle(cle, pages[cle]) }));
    lignes.push({ cle: 'theme', valeur: completerTheme(theme) });
    if (JSON.stringify(lignes).length > 1500000) return { erreur: 'Le contenu est trop volumineux.' };
    const db = supabaseAdmin();
    const { data: avant } = await db.from('site_reglages').select('cle, valeur').in('cle', lignes.map((l) => l.cle));
    const changees = lignes.filter((l) => JSON.stringify(avant?.find((a) => a.cle === l.cle)?.valeur) !== JSON.stringify(l.valeur));
    if (!changees.length) return { ok: true };
    const anciennes = (avant ?? []).filter((a) => changees.some((c) => c.cle === a.cle));
    if (anciennes.length) await db.from('site_versions').insert(anciennes.map((r) => ({ cle: r.cle, valeur: r.valeur, cree_par: moi.id })));
    const maintenant = new Date().toISOString();
    const { error } = await db.from('site_reglages').upsert(changees.map((l) => ({ ...l, maj_le: maintenant, maj_par: moi.id })));
    if (error) return { erreur: "L'enregistrement a échoué. Réessaie." };
    revalidatePath('/', 'layout');
    return { ok: true };
  } catch (e) {
    return { erreur: e.message || "L'enregistrement a échoué." };
  }
}

// Envoie une image dans la médiathèque du site et renvoie son adresse publique
export async function envoyerImage(formData) {
  try {
    await admin();
    const fichier = formData.get('fichier');
    if (!fichier || typeof fichier === 'string' || !fichier.size) return { erreur: 'Aucune image choisie.' };
    if (!/^image\/(jpeg|png|webp|gif|svg\+xml)$/.test(fichier.type)) return { erreur: 'Formats acceptés : JPG, PNG, WebP, GIF ou SVG.' };
    if (fichier.size > 8 * 1024 * 1024) return { erreur: "L'image dépasse 8 Mo." };
    const ext = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif', 'image/svg+xml': 'svg' }[fichier.type];
    const nom = (fichier.name || 'image').replace(/\.[^.]+$/, '').normalize('NFD').replace(/[^\w-]+/g, '-').slice(0, 40).toLowerCase() || 'image';
    const chemin = `images/${Date.now()}-${nom}.${ext}`;
    const db = supabaseAdmin();
    const { error } = await db.storage.from('site').upload(chemin, await fichier.arrayBuffer(), { contentType: fichier.type, upsert: false });
    if (error) return { erreur: "L'envoi de l'image a échoué." };
    return { url: db.storage.from('site').getPublicUrl(chemin).data.publicUrl };
  } catch (e) {
    return { erreur: e.message || "L'envoi de l'image a échoué." };
  }
}

// Liste des images déjà envoyées (médiathèque)
export async function listerImages() {
  try {
    await admin();
    const db = supabaseAdmin();
    const { data } = await db.storage.from('site').list('images', { limit: 100, sortBy: { column: 'created_at', order: 'desc' } });
    return (data ?? []).filter((f) => f.name && !f.name.startsWith('.')).map((f) => db.storage.from('site').getPublicUrl(`images/${f.name}`).data.publicUrl);
  } catch {
    return [];
  }
}
