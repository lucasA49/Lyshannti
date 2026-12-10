@AGENTS.md

# PROJET LYSHANNTI – SITE WEB + BLOG + CRM

## Objectif
Développer un site web professionnel, élégant, responsive et optimisé SEO, intégrant un blog administrable et un espace d'administration CRM sécurisé.

## 1. Identité visuelle
Respecter strictement la palette :
- Prune : `#211325`
- Rose poudré : `#EED8D4`
- Or clair : `#F4D08A`

Style : élégant, premium, floral, moderne et épuré. Playfair Display pour les titres, Inter pour les textes (via `next/font/google`).

## 2. Pages publiques
- **Accueil :** présentation, prestations, valeurs, articles récents et appels à l'action.
- **Prestations :** présentation détaillée des services.
- **À propos :** histoire, parcours, valeurs et présentation.
- **Blog :** articles, catégories, recherche et pagination.
- **Article :** contenu riche, images, titres structurés et SEO.
- **Contact :** formulaire avec nom, email, téléphone, sujet et message.

## 3. Back-office / CRM
Espace sécurisé `/admin` comprenant :
- Dashboard avec statistiques.
- Gestion complète des articles (CRUD).
- Éditeur de texte riche Tiptap.
- Gestion des catégories et tags.
- Bibliothèque d'images.
- Paramètres SEO par article : Meta Title, Meta Description, slug, mot-clé principal, URL canonique, Open Graph et ALT.
- Gestion des demandes de contact : consultation, recherche, filtres et statuts (nouveau, en cours, traité).

## 4. Backend et base de données
MySQL / MariaDB (Hostinger MySQL) avec Prisma 7 (adaptateur `@prisma/adapter-mariadb` via `src/lib/db-adapter.ts`, config dans `prisma.config.ts`, client généré dans `src/generated/prisma`, non versionné : `npm run build` lance `prisma generate`). Passage de PostgreSQL à MySQL validé le 2026-12-02. En MySQL, un `String` sans précision = VARCHAR(191) : tout texte plus long a un `@db.VarChar(n)` / `@db.Text` aligné sur la limite Zod.

Tables principales : `users`, `articles`, `categories`, `tags`, `article_tags`, `media`, `contacts`, `settings`.

Les identifiants, dates, relations et contraintes doivent être correctement gérés par Prisma.

Le formulaire de contact enregistre les demandes en base et envoie une notification email via Resend.

## 5. Stack technique déjà installée
- Next.js 16.4.4 / React 19.3.0 / TypeScript
- Tailwind CSS 4
- shadcn/ui avec Base UI, style `base-nova` (composants dans `src/components/ui`, helper `cn` du paquet `cn`)
- Prisma 7 + MySQL (`@prisma/adapter-mariadb`)
- NextAuth `next-auth` v4 (pas Auth.js v5) + `bcryptjs`
- Tiptap 3
- Resend
- Zod 4 + React Hook Form
- Lucide React, Sonner, next-themes
- Sharp

Ne pas réinstaller les dépendances déjà présentes. Vérifier leur compatibilité avant toute configuration.

## 6. Exigences techniques
- Architecture modulaire et composants réutilisables.
- Responsive design mobile, tablette et desktop.
- SEO technique : métadonnées, sitemap, robots.txt, Schema.org, canonical et Open Graph.
- Sécurité : validation serveur, authentification, protection des routes et variables d'environnement.
- Respect du RGPD et accessibilité WCAG 2.2 AA.
- Optimisation des performances et des images.

## 7. Méthode de travail obligatoire
Ne pas commencer à coder immédiatement.

1. Analyser le projet et les dépendances existantes.
2. Vérifier la compatibilité des versions.
3. Proposer l'architecture technique.
4. Préparer l'arborescence.
5. Configurer PostgreSQL et Prisma.
6. Préparer le schéma de base de données.
7. Présenter une roadmap.
8. Attendre la validation de l'utilisateur avant de développer.

Ensuite, développer progressivement, fonctionnalité par fonctionnalité, en testant chaque étape.

Ne créer aucune fonctionnalité fictive. Ne rien supprimer sans validation.

## 8. Résultat attendu
Un site vitrine professionnel avec blog dynamique, espace administrateur sécurisé, CRM de gestion des contacts, système d'emails et référencement SEO.

Code propre, documenté, maintenable et évolutif.

**Priorités : qualité, sécurité, design, SEO et expérience utilisateur.**

## Conventions front
- Le nom de la marque s'écrit **Lyshannti** (avec deux n), même si la maquette écrit « Lyshanti ».
- Les couleurs de la marque sont des classes Tailwind : `plum`, `blush` et `gold` (définies dans `globals.css`). Polices : `font-heading` (Playfair) et `font-sans` (Inter).
- Boutons de la marque : `buttonVariants({ variant: "gold" | "outline-plum", size: "cta" })`.
- Le nom, la navigation et le CTA du site sont dans `src/config/site.ts`.
- Pages publiques dans `src/app/(site)/`, avec leur layout (header). Le futur `/admin` aura son propre layout.
- Composants : `src/components/layout/` (header, footer, container), `src/components/brand/` (logo, lotus), `src/components/home/` (sections de l'accueil).
- Tant que le backend n'est pas prêt, les données de démonstration sont dans des fichiers marqués comme provisoires.
- Toujours vérifier en mobile (390 px), tablette (768 px) et desktop.
- Admin : `src/app/admin/(auth)` (connexion, mot de passe) et `src/app/admin/(dashboard)` (back-office avec `AdminShell`). Menu dans `src/lib/admin/nav.ts` (`available: false` = « Bientôt », jamais de lien 404). Données via `src/lib/admin/*.ts` (démo dans `content/admin.placeholder.ts`, bandeau « Données de démonstration » tant que `isDemo`). Formulaires non branchés = message explicite, jamais de fausse réussite.
- Authentification admin : `src/lib/auth/options.ts` (NextAuth), `src/lib/auth/session.ts` (`getAdminSession` / `requireAdmin`, à appeler dans CHAQUE page, Server Action et Route Handler de l'admin), `src/proxy.ts` (première redirection). Compte de développement : `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD` dans `.env`.
- Après toute migration / `prisma generate`, redémarrer `npm run dev` : le client Prisma est gardé en mémoire (`globalThis`) et garderait l'ancien schéma.
- Démo GitHub Pages figée depuis le 2026-11-03 (workflow en lancement manuel) : le backend a besoin d'un serveur.
- Source des données : `DATABASE_URL` défini → MySQL (`src/lib/blog-db.ts`, `src/lib/admin/admin-db.ts`, chargés à la demande) ; absent → données de démo (build GitHub Pages). Les composants « use client » n'importent que des fichiers sans accès aux données (`blog-types.ts`, `blog-urls.ts`, `admin/labels.ts`, `blog-demo.ts`) ; jamais `@/lib/db`, `@/lib/blog` ou `@/lib/admin/*` (sauf `import type`).
- Écritures de l'admin : Server Actions dans `src/lib/admin/actions/*.ts` (« use server ») — toujours `requireAdmin()` + validation Zod, puis `revalidatePath` (admin + blog + accueil + sitemap). Routes du blog en `dynamicParams = true` (un article publié après le build s'affiche à sa première visite).
- Images : envoi par Server Action (`src/lib/admin/actions/media.ts`), format vérifié par sharp, ré-encodage WebP (EXIF/GPS retirés, 2400 px max), nom généré. Stockage derrière `src/lib/storage`, servi par `/media/[key]` : en base MySQL (table `media_files`, MEDIUMBLOB) dès que `DATABASE_URL` existe, car un redéploiement Hostinger vide le dossier du site (validé le 2026-12-10) ; disque local `STORAGE_DIR` sans base.
- Reste à faire avant la mise en ligne : retirer le mode démo et l'export GitHub Pages (`next.config.ts`).
- Blog : toutes les lectures passent par `src/lib/blog.ts` (fonctions async, mêmes signatures quand Prisma remplacera `posts.placeholder.ts`). URL : `/blog`, `/blog/page/n`, `/blog/categorie/slug(/page/n)`, `/blog/recherche?q=` (noindex). Slugs d'article interdits : `page`, `categorie`, `recherche`. Icône de catégorie = liste fermée (`CategoryIcon`). En base : index (status, publishedAt) et (categoryId, publishedAt), recherche insensible à la casse et aux accents (collation MySQL `utf8mb4_unicode_ci`), compteur de vues pour « Articles populaires », revalidation des pages à chaque publication.
- Contenu des articles : document JSON Tiptap (colonne JSON), jamais de HTML brut. Rendu par `RichText` (`src/components/blog/rich-text.tsx`), qui mappe chaque nœud vers un composant. Blocs prévus pour l'éditeur de l'admin : titres, paragraphes, listes, liens, citation, séparateur lotus, `image` (layout full / wide / left / right + légende), `mediaText` (image à gauche ou à droite + texte), `pullQuote` (citation mise en avant), `callout` (encadré). Tout nouveau bloc doit être ajouté aux deux : extension Tiptap de l'admin ET `RichText`.

## À fournir par l'utilisateur
- Les vraies photos (Hero, prestations, approche, articles) : pour l'instant ce sont des `ImagePlaceholder`.
- Les URL Instagram, Facebook et LinkedIn, dans `siteConfig.socials` : un réseau sans URL n'est pas affiché.
- Le contenu des pages légales (mentions légales, confidentialité, cookies) : les liens du footer existent déjà.
- Le nom de domaine définitif : nécessaire pour `metadataBase`, les URL canoniques, Open Graph, `sitemap.xml` et `robots.txt`.
- Les coordonnées réelles (téléphone, email, ville, horaires) : `siteConfig.contact` contient pour l'instant celles de la maquette.
- Les infos de l'activité (ville ou zone, adresse si cabinet, téléphone, horaires) : pour le titre SEO de l'accueil et les données structurées Schema.org.
- Un visuel de partage Open Graph (1200×630) et un favicon / logo en SVG ou PNG.

## SEO / SEA
En place :
- `siteConfig.url` (`NEXT_PUBLIC_SITE_URL`) et `siteConfig.indexable` (`NEXT_PUBLIC_SITE_INDEXABLE`), voir `.env.example`. La démo GitHub Pages est en `noindex` + `robots.txt` `Disallow: /`.
- Chaque page utilise `pageMetadata()` (`src/lib/seo.ts`) : titre, description, canonical, Open Graph et Twitter complets. Image de partage : `public/og-image.png`.
- `sitemap.ts`, `robots.ts`, `manifest.ts`, `icon.svg`, `public/apple-touch-icon.png`, JSON-LD `WebSite` + `Organization` sur l'accueil.
- `trailingSlash: true` partout (une seule URL par page).
- En-têtes de sécurité dans `next.config.ts` (hors GitHub Pages). CSP à ajouter avec le backend.
- Performance : pas de Base UI dans le JS des pages publiques (`buttonVariants` dans `button-variants.ts`, menu mobile en `<dialog>` natif, `<input>` natif). Ne pas importer `@/components/ui/button` dans les pages publiques.

Reste à faire :
- Passer `NEXT_PUBLIC_SITE_INDEXABLE=true` et `NEXT_PUBLIC_SITE_URL` sur le domaine définitif, puis déclarer le sitemap dans Google Search Console.
- JSON-LD `LocalBusiness` (adresse, téléphone, horaires) quand les vraies coordonnées seront connues.
- Textes de l'accueil à aligner sur l'activité réelle (soins énergétiques) : titre SEO, description du site, sections.
- Contenu des pages légales (actuellement vides).
- SEA : suivi des conversions (Google Ads / GA4) seulement avec un bandeau de consentement et le Consent Mode v2.
- Photos : `next/image` avec `preload`/`fetchPriority` sur l'image principale (LCP), images en WebP.

## Ordre de travail
Le projet est **au tout début de son développement** : le site n'est pas encore en ligne. Les points en attente (domaine, infos de l'activité, photos, analytics) seront traités plus tard. Ne pas bloquer l'avancement dessus ni les redemander à chaque étape.
Le **front** passe en premier. Le backend vient après. Attendre les instructions de l'utilisateur pour chaque étape.

## Sécurité et données – points à discuter avant le backend (ne rien coder sans validation)
La base de données va vivre longtemps (articles du blog) et l'admin se connecte pour les gérer.
- **Mots de passe** : hachage `bcryptjs` (le sel est généré et stocké automatiquement dans le hash, coût ≥ 12) ou argon2id. Jamais de mot de passe en clair ni de hash « maison ».
- **Sessions** : NextAuth v4 + Credentials impose des sessions JWT (cookie chiffré). Un JWT ne se révoque pas avant expiration → durée courte + `sessionVersion` en base (décision prise : voir « Décisions prises »).
- **Cookies / tokens** : httpOnly, Secure, SameSite=Lax, jamais dans `localStorage`. Secret d'auth long et aléatoire dans `.env`.
- **Connexion** : pas d'inscription publique (admin créé par un script de seed), limitation des tentatives (anti-brute-force), messages d'erreur génériques. 2FA en option.
- **Protection des routes** : `proxy.ts` (Next 16) pour rediriger, MAIS vérification de la session dans chaque Server Action / Route Handler (le proxy seul ne suffit pas).
- **Réinitialisation du mot de passe** : token aléatoire, haché en base, usage unique, expiration courte.
- **Contenu Tiptap** : assainir le HTML côté serveur avant enregistrement et affichage (XSS).
- **Uploads d'images** : vérifier type et taille, renommer, ne jamais exécuter.
- **Validation** : Zod côté serveur sur toutes les entrées ; Prisma protège des injections SQL.
- **Données durables** : `prisma migrate` (jamais `db push` en production), sauvegardes automatiques de la base, suppression douce (`deletedAt`) pour les articles.
- **En-têtes de sécurité** : CSP, HSTS, X-Frame-Options, etc.

## Backend – à revoir plus tard (ne pas traiter avant que l'utilisateur le demande)
Décisions prises :
- Authentification (validé le 2026-11-03) : on garde NextAuth v4 (déjà installé, 1 à 2 comptes admin). Credentials + JWT de courte durée, `sessionVersion` en base vérifié à chaque requête (changer le mot de passe déconnecte partout), hash bcryptjs coût 12, limitation des tentatives via `login_attempts`, mot de passe oublié via `password_reset_tokens` + Resend, vérification de session dans chaque Server Action / Route Handler. Pas de Better Auth.
- Formulaire de contact (validé le 2026-11-03) : e-mail de notification via Resend à chaque demande (Reply-To = visiteur, pour répondre depuis la boîte mail) ET copie en base. Page Contacts de l'admin volontairement légère : liste, recherche, statut (Nouveau / En cours / Traité), lecture, suppression. Suppression automatique des demandes après 12 mois (RGPD, à mentionner dans la politique de confidentialité). Anti-spam : champ piège (honeypot) + limitation des envois. Pas de CRM complet.

Décisions ouvertes :
- Hébergement (réflexion en cours, 2026-11-03) : Vercel Pro (~20 €/mois, base Neon via le Marketplace Vercel en région Europe, zéro maintenance ; l'offre gratuite Hobby est interdite en usage commercial) OU VPS (Hetzner/OVH/Scaleway ~5–10 €/mois + Coolify, PostgreSQL sur le serveur, sauvegarde nocturne externalisée sur R2 + test de restauration mensuel, maintenance 1–2 h/mois). Le code est le même dans les deux cas. Proposé en complément : Cloudflare R2 (images, sauvegardes), Resend région Europe. Comptes à créer au nom de la cliente.
- Stockage des images de la bibliothèque média (disque local, Vercel Blob, S3…).
- Source des statistiques du dashboard (données internes uniquement, ou outil d'analytics).
- Bandeau de consentement cookies (RGPD), nécessaire seulement si un outil d'analytics ou de suivi est ajouté.

Nettoyage des dépendances :
- `npm audit` signale des vulnérabilités, pas encore analysées. Ne pas lancer `npm audit fix --force` sans validation.
- `shadcn` est un outil en ligne de commande : il devrait être dans les `devDependencies`.
- Paquets en trop à retirer avec `npm prune` : `@emnapi/runtime`, `@img/sharp-wasm32`.

Déjà fait :
- `prisma7.config.ts` renommé en `prisma.config.ts` (`prisma validate` passe).
- `dotenv` ajouté aux `devDependencies`.
- Schéma Prisma complet (12 tables) et première migration `init` appliquée.
- Passage à MySQL (2026-12-02) : migrations PostgreSQL remplacées par une migration `init` MySQL. Hébergement : Hostinger (Node.js + MySQL inclus), commande de compilation `npm run build` (generate + `scripts/migrate.mjs` = `migrate deploy` si `DATABASE_URL` + `next build --webpack` : Turbopack ne peut pas lancer le processus Node de PostCSS sur Hostinger). Tailwind via `postcss.config.mjs` (`@tailwindcss/postcss`). Base locale : à installer (MySQL ou MariaDB) pour développer avec la base ; Postgres.app n'est plus utilisé.
