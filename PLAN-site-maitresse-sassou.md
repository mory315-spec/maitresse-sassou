# Plan de construction — site Maîtresse Sassou (sur mesure)

Nom de domaine : **maitresse-sassou.com**

Maquette de référence : canvas « Site Maîtresse Sassou », page « Version enfantine » (4 écrans : Accueil, Back-office planning, Boutique, Espace programmes).

## Charte
- Police : Nunito (300 à 800).
- Couleurs : fond #FFF8EE, boutons vert sapin #2F7D6D, titres #2B3A55, texte #4A5368, corail #F0806A, jaune #FFD98A / #F6C453, menthe #9ED9C0 / #DDF2EA, pêche #FDEBD3.
- Pas de bleu ciel.
- Pour les formations en ligne, le site emploie le mot « programmes ».

## Technique proposée
| Brique | Outil | Rôle |
|---|---|---|
| Site + back-office | Next.js (React) | pages publiques, espace élève, espace admin |
| Base de données + comptes | Supabase | parents, enfants, créneaux, commandes, progression |
| Paiement | Stripe | séances, livrets, programmes |
| Visio | API Zoom (Server-to-Server OAuth) | création automatique d'un lien par séance réservée |
| Vidéos des programmes | Bunny Stream ou Vimeo | lecture protégée, pas de téléchargement |
| Fichiers PDF | Supabase Storage | livrets, liens de téléchargement temporaires |
| E-mails | Resend | confirmations, rappels de séance, accès aux achats |
| Hébergement | Vercel | mise en ligne et nom de domaine |

## Étapes

### Étape 1 : les fondations
- Créer le projet Next.js et y appliquer la charte.
- Créer les tables Supabase : `parents`, `enfants`, `creneaux`, `produits`, `commandes`, `programmes`, `modules`, `lecons`, `progression`.
- Créer deux rôles : `admin` pour l'enseignante et `parent`.
- Mettre en place la connexion par e-mail, avec un lien magique et sans mot de passe.

### Étape 2 : les pages publiques
- Construire l'accueil, la page « À propos », la boutique et la page de chaque produit.
- Ajouter les mentions légales, les CGV et la politique de confidentialité.
- Soigner le référencement : balises, sitemap et pages par thème (« cours de français pour enfant expatrié », etc.).

### Étape 3 : le planning et les réservations (back-office)
- Construire la grille de la semaine pour l'enseignante :
  - ouverture de créneaux ;
  - glisser-déposer du prénom d'un enfant sur un créneau ;
  - bouton « Libérer ».
- Créer automatiquement la réunion Zoom quand un créneau est rempli, puis envoyer le lien par e-mail au parent et l'afficher dans l'espace élève.
- Côté parent, permettre de réserver un créneau libre et de payer (Stripe), à la séance ou par forfait.
- Gérer les fuseaux horaires : chaque parent voit l'heure de son pays.
- Envoyer des rappels automatiques 24 h et 1 h avant la séance.

### Étape 4 : la boutique
- Vendre les livrets en PDF : paiement Stripe, puis téléchargement immédiat et envoi par e-mail.
- Vendre les programmes : paiement Stripe, puis accès ouvert dans l'espace élève.
- Ajouter une page « Commandes » dans le back-office.

### Étape 5 : l'espace programmes
- Organiser chaque programme en modules et en leçons, chaque leçon ayant une vidéo, un texte et des PDF.
- Ajouter le menu des modules, le bouton « Marquer comme terminée », les boutons « Précédente » et « Suivante », et la barre de progression.
- Permettre à l'enseignante d'ajouter et de réordonner les leçons depuis le back-office.

### Étape 6 : les tests et la mise en ligne
- Faire des paiements tests avec Stripe en mode test.
- Faire des réservations tests depuis plusieurs fuseaux horaires.
- Vérifier le site sur téléphone.
- Brancher le nom de domaine et passer Stripe en mode réel.

## À demander à l'enseignante avant de commencer
- Dans quel pays son activité est-elle déclarée ? Cela conditionne le compte Stripe, la TVA et les mentions légales.
- A-t-elle un abonnement Zoom payant ? Un compte gratuit limite la durée des réunions.
- Quels sont ses tarifs : séance, forfait, livrets, programmes ?
- Quelle est sa politique d'annulation (délai, remboursement) ?
- Où sont ses fichiers : livrets en PDF, vidéos, photos ?

## Ce que ce choix implique
- Ce que ça apporte :
  - un site fidèle à la maquette, sans dépendre d'extensions payantes ;
  - un planning exactement comme elle le veut ;
  - aucune commission de plateforme sur ses ventes, en dehors des frais Stripe.
- Ce que ça coûte :
  - plusieurs semaines de développement ;
  - les frais Stripe sur chaque paiement ;
  - les offres payantes de Supabase, Vercel et de l'hébergement vidéo dès que le trafic grossit ;
  - la maintenance : mises à jour, sauvegardes, bugs, et Zoom qui fait évoluer son API, ce qui demande de suivre ces changements ;
  - le RGPD : le site stocke des données d'enfants, donc il faut collecter le minimum (prénom et niveau) et une politique de confidentialité claire.
