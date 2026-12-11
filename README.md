# maitresse-sassou.com

Site de Maîtresse Sassou : cours en direct sur Zoom, boutique de livrets, programmes en ligne.
Le plan complet est dans `PLAN-site-maitresse-sassou.md` (à mettre à la racine du projet pour Claude Code).

## Ce qui est fait
- Étape 1 : schéma de base de données (`supabase/schema.sql`), connexion par lien magique, espace parent et back-office protégés.
- Étape 2 (début) : charte graphique, en-tête, pied de page, page d'accueil.
- Étape 3 (côté enseignante) : planning de la semaine sur `/admin` — ouvrir des créneaux, glisser-déposer un élève (ou clic sur l'élève puis sur le créneau), création automatique de la réunion Zoom, « Libérer », « Supprimer », ajout rapide d'un élève, semaine précédente/suivante, heures dans le fuseau de l'enseignante.

- E-mails (Resend) : confirmation avec le lien Zoom quand l'enseignante place un élève, e-mail d'annulation quand elle libère, rappels 24 h et 1 h avant (route `/api/rappels`, lancée toutes les heures par `vercel.json`).
- Espace parent (`/espace`) : prochaines séances avec bouton « Rejoindre sur Zoom », ajout des enfants, choix du fuseau horaire. Un élève ajouté par l'enseignante avec l'e-mail du parent est rattaché automatiquement quand le parent crée son compte.

- Programmes (étape 5) : parcours suivi par l'ENFANT, comme Schoolmaker (ex. « Programme CM1 »). Les étapes s'ouvrent dans l'ordre : l'étape suivante reste verrouillée tant que la précédente n'est pas validée. Validation par un quiz (toutes les réponses justes, vérifiées sur le serveur) ou, sans quiz, par « J'ai terminé cette étape ». Progression par enfant, visible dans l'espace parent et dans le back-office. `/admin/programmes` : modules, étapes, vidéo, texte, fiches, quiz, inscription des élèves.

- Boutique `/boutique` en vitrine (filtres livrets / programmes, bouton « Je le veux » vers Contact en attendant Stripe) et `/admin/boutique` pour ajouter et modifier les produits.
- Contact `/contact` : formulaire envoyé par e-mail à `CONTACT_EMAIL`, avec piège à robots.
- Pages légales `/mentions-legales`, `/cgv`, `/confidentialite` : modèles à compléter (tout ce qui est entre crochets) et à faire relire.

- Contenus repris de l'ancien site (msha.ke/maitressesassou) : « La maîtresse des enfants du monde », « Pourquoi choisir mon accompagnement ? » (systèmes scolaires, HPI/HPE, TDAH, dys, 4 matières), « Mes services » (écriture, lecture méthode Apili, soutien scolaire, lecture en anglais), contact WhatsApp / e-mail / Instagram.
- Avis des parents : section sur l'accueil (3 premiers), page `/avis` (tous), et `/admin/avis` pour coller les avis en une fois (prénom sur la 1re ligne, texte dessous, ligne vide entre deux avis).

## Démarrer
1. `npm install`
2. Créer un projet sur supabase.com, puis coller `supabase/schema.sql` dans SQL Editor et l'exécuter.
3. Copier `.env.example` en `.env.local` et remplir l'URL et la clé « anon » du projet Supabase.
4. Dans Supabase > Authentication > URL Configuration, ajouter `http://localhost:3000/auth/callback` (et plus tard `https://maitresse-sassou.com/auth/callback`).
5. `npm run dev`, puis ouvrir http://localhost:3000
6. Zoom : sur marketplace.zoom.us > Develop > Build App > **Server-to-Server OAuth**. Ajouter les autorisations de création et de suppression de réunions, activer l'app, puis copier Account ID, Client ID et Client Secret dans `.env.local`.
7. Copier aussi la clé `service_role` de Supabase (Settings > API) dans `SUPABASE_SERVICE_ROLE_KEY`. Elle ne doit jamais être publiée.
8. E-mails : créer un compte sur resend.com, valider le domaine maitresse-sassou.com (enregistrements DNS), puis remplir `RESEND_API_KEY` et `EMAIL_EXPEDITEUR`.
9. Rappels : choisir une longue phrase secrète pour `CRON_SECRET` et la mettre aussi dans les variables d'environnement Vercel.
10. Se connecter une fois avec l'e-mail de l'enseignante, puis dans SQL Editor :
   `update profils set role = 'admin' where email = 'SON-EMAIL';`

## Pages
- `/` accueil · `/connexion` · `/espace` (parent) · `/admin` (enseignante)
- À venir : paiement Stripe (réservation par le parent, achat des livrets et programmes), envoi des PDF depuis le back-office, `/programmes`, `/contact`, pages légales, planning (étape 3).
