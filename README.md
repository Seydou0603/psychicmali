# Psychic Mali

Site professionnel en psychologie et santé mentale : articles, prise de rendez-vous et contact.

## Fonctionnalités

- **Page d'accueil** : présentation, phrase inspirante, boutons « Prendre rendez-vous » et « Lire les articles », section valeurs (confidentialité, écoute, accompagnement).
- **Blog** : liste d’articles par date, image par article, catégories (dépression, traumatismes, anxiété, santé mentale, éducation psychologique).
- **Prendre rendez-vous** : formulaire (nom, email, sujet, message, créneau) ; les demandes sont enregistrées et consultables dans l’admin.
- **Contact** : email, téléphone/WhatsApp, réseaux sociaux, formulaire de contact.
- **Admin** (`/admin`) : tableau de bord, gestion des articles (création, modification, suppression), liste des demandes de rendez-vous avec statuts (en attente, confirmé, annulé).

## Démarrage

```bash
# Installer les dépendances
npm install

# Lancer en développement
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000).

- **Site public** : accueil, blog, rendez-vous, contact.
- **Administration** : [http://localhost:3000/admin](http://localhost:3000/admin) (aucune authentification pour l’instant ; à protéger en production, par exemple par mot de passe ou hébergeur).

## Build et production

```bash
npm run build
npm start
```

Les données (articles, rendez-vous) sont stockées dans les fichiers `data/articles.json` et `data/appointments.json`. En production sur un hébergement serverless (ex. Vercel), le système de fichiers peut être en lecture seule : prévoir une base de données ou un service de stockage si besoin.

## Personnalisation

- **Coordonnées** : modifier email, téléphone, WhatsApp et liens réseaux dans `src/app/contact/page.tsx`.
- **Images des articles** : placer les images dans `public/images/` et indiquer le chemin (ex. `/images/mon-article.jpg`) dans le champ Image de l’article en admin.
- **Design** : couleurs et polices dans `tailwind.config.ts` et `src/app/globals.css`.

## Sécurité et confidentialité

- Les textes du site rappellent la confidentialité (footer, page Contact, page Politique de confidentialité).
- En production, utiliser **HTTPS** et protéger l’accès à `/admin` (authentification, restriction IP, etc.).

## Évolutions possibles

- Paiement en ligne, consultation vidéo, newsletter, espace patient, e-books, témoignages.
- Envoi d’email automatique à la réception d’une demande de rendez-vous (ex. avec Nodemailer ou un service type SendGrid).
