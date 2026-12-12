'use server';

import { revalidatePath } from 'next/cache';
import { utilisateurConnecte } from '@/lib/supabase/server';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { completerPage, completerTheme } from '@/lib/site/defauts';

async function admin() {
  const moi = await utilisateurConnecte();
  if (moi?.profil?.role !== 'admin') throw new Error('Accès réservé.');
  return moi;
}

// Publie les réglages du site (accueil + thème) et garde une copie de la version précédente
export async function enregistrerSite(accueil, theme) {
  try {
    const moi = await admin();
    const page = completerPage(accueil);
    const t = completerTheme(theme);
    if (JSON.stringify({ page, t }).length > 600000) return { erreur: 'Le contenu est trop volumineux.' };
    const db = supabaseAdmin();
    const { data: avant } = await db.from('site_reglages').select('cle, valeur').in('cle', ['accueil', 'theme']);
    if (avant?.length) await db.from('site_versions').insert(avant.map((r) => ({ cle: r.cle, valeur: r.valeur, cree_par: moi.id })));
    const { error } = await db.from('site_reglages').upsert([
      { cle: 'accueil', valeur: page, maj_le: new Date().toISOString(), maj_par: moi.id },
      { cle: 'theme', valeur: t, maj_le: new Date().toISOString(), maj_par: moi.id },
    ]);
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
