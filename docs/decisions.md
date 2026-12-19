# Décisions d’architecture

## 2026-12-15 — Initialisation du socle

- **Choix :** Next.js App Router, TypeScript strict, Tailwind CSS 4 et configuration shadcn/ui sans composant importé.
- **Alternatives écartées :** initialiser les routes et intégrations métier dès cette phase.
- **Raison :** limiter le périmètre à la phase 0 du blueprint ; les pages métier et dépendances correspondantes viendront dans leurs phases respectives.

## 2026-12-16 — Identité et contenus éditoriaux

- **Choix :** charger Inter via `next/font`, partager un shell serveur avec un menu mobile shadcn/ui, et centraliser textes, coordonnées et métadonnées dans `src/content/`.
- **Alternatives écartées :** charger la police depuis le navigateur, écrire les textes dans les composants ou inventer les informations légales absentes.
- **Raison :** préserver l’accessibilité et une source éditoriale unique ; les champs juridiques manquants restent vides et commentés avant validation.

## 2026-12-16 — Identité et contenus éditoriaux

- **Choix :** centraliser textes, coordonnées configurables, métadonnées et champs légaux dans `src/content/`, puis les rendre dans des pages serveur.
- **Alternatives écartées :** écrire les libellés directement dans les composants ou inventer des informations légales manquantes.
- **Raison :** conserver une source éditoriale unique et ne publier que les coordonnées fournies ; les champs légaux encore inconnus restent vides avec un TODO.

## 2026-12-16 — Animations de la phase 3

- **Choix :** utiliser Motion 15.0.3 pour les révélations, la transition d’entrée, les tuiles à mise en page animée, le parcours SVG et le dessin de la tuile « 73 Ta ».
- **Alternatives écartées :** ajouter une seconde bibliothèque d’animation ou faire dépendre la visibilité du contenu de JavaScript.
- **Raison :** Motion correspond à la pile du blueprint ; les textes serveur sont pré-rendus visibles et `MotionConfig` suit la préférence système. Les micro-interactions n’animent que l’opacité et les transformations ; le canvas et le tracé SVG utilisent les effets expressément prévus.
- **Mesures de performance :** charger le canvas avec `next/dynamic` côté navigateur, plafonner son DPR à 2, limiter à cinq traces sous 640 px, arrêter l’animation hors écran ou onglet masqué et ne traiter le pointeur que sur les appareils à pointeur fin.
- **Mesure du build :** la page pré-rendue `/` référence 12 scripts JavaScript, pour 784 922 octets non compressés et environ 255 977 octets après compression gzip locale. Cette mesure porte sur les scripts de la page, sans CSS ni préchargement JavaScript d’autres routes.

## 2026-12-16 — Finitions front-end phase 3 bis

- **Choix :** remplacer Inter par Sora pour les titres, DM Sans pour le texte et IBM Plex Mono pour les détails, tous auto-hébergés par `next/font` avec le sous-ensemble latin.
- **Alternatives écartées :** charger les polices par CSS distant ou ajouter une bibliothèque d’animation ; les familles demandées et Motion couvrent les besoins sans requête navigateur supplémentaire.
- **Raison :** centraliser les trois rôles typographiques et garder les animations compatibles avec la réduction du mouvement. Les libellés accessibles, de copie et d’état restent dans `src/content/`.
- **Choix :** réaliser Liquid Glass en CSS avec un filtre SVG défini une fois, une variante opaque de repli et les actions de contact en ancres HTML.
- **Alternatives écartées :** ajouter un moteur WebGL ou une bibliothèque de verre ; un flou léger suffit hors Chromium et sur les appareils qui ne prennent pas en charge les filtres.
- **Mesures de performance :** les boutons ne font pas de flou d’arrière-plan sur mobile ; l’en-tête n’en active qu’un après défilement. Le canvas du pied de page réutilise le moteur du héros, mais à faible densité, à vitesse réduite et chargé à proximité de sa zone. Le circuit de contact emploie SVG et Motion ; ses particules ne modifient que `transform` et `opacity`.
- **Mesures de poids JavaScript :** les scripts référencés par le HTML pré-rendu pèsent `/` 806 464 octets bruts (264 606 gzip), `/services` 813 286 (267 694 gzip), `/approche` 807 368 (265 051 gzip) et `/contact` 828 996 (272 822 gzip). Compression gzip locale ; CSS, polices et autres ressources exclus.
- **Vérification mobile :** à 360 px, les quatre routes n’ont pas de débordement horizontal et présentent chacune un seul `h1`. Lighthouse n’a pas été exécuté, son outil n’étant pas disponible dans le dépôt ; aucun score minimal ne peut donc être confirmé.

## 2026-12-17 — Formulaire et conservation des demandes

- **Choix :** Prisma ORM 6.19.3 avec le connecteur PostgreSQL natif ; `DATABASE_URL` utilise l’URL poolée Neon pour les connexions applicatives et `DIRECT_URL` l’URL directe pour Prisma Migrate.
- **Alternatives écartées :** Prisma ORM 7 avec adaptateur de pilote supplémentaire, car l’adaptateur Neon ajouterait une dépendance hors de la liste autorisée pour cette phase.
- **Raison :** le guide officiel Prisma ORM 6 pour Neon documente le pooler et `directUrl` dans le schéma. Un singleton Prisma est conservé en développement ; l’index `createdAt` rend la purge annuelle ciblée. Les adresses IP ne sont jamais persistées et seule leur empreinte SHA-256 sert de clé de limitation Upstash.
- **Choix :** exécuter dans l’action l’ordre honeypot, fenêtre glissante Upstash (5 demandes par heure), vérification Cloudflare Turnstile, schéma Zod, insertion Prisma, puis courriels Resend/React Email.
- **Alternatives écartées :** persister avant les contrôles anti-abus ou exposer les détails techniques et personnels dans les retours/logs.
- **Raison :** l’action accepte un objet non fiable, vérifie chaque étape côté serveur et ne passe jamais les champs utilisateur dans les en-têtes. Une panne d’e-mail après insertion reste un succès pour le visiteur ; une panne de base laisse les valeurs du formulaire et les contacts directs disponibles.
- **Conservation :** le script `npm run purge:requests` efface les demandes de plus de douze mois via `DATABASE_URL`. L’exécuter périodiquement depuis l’hébergeur ; la planification, la validation juridique de la politique, les formalités IPDCP et les transferts hors du Togo restent à confirmer avant mise en ligne.

## 2026-12-17 — Limitation et diagnostic des demandes

- **Choix :** rendre le plafond et la durée Upstash configurables avec `RATE_LIMIT_MAX` et `RATE_LIMIT_WINDOW_MIN`, avec des valeurs par défaut de 5 demandes par heure en production et 50 en développement. En cas de refus, l’interface indique le délai arrondi à la minute suivante depuis la date de réinitialisation Upstash.
- **Alternatives écartées :** garder le seuil codé en dur ou afficher un délai vague qui ne permet pas de savoir quand réessayer.
- **Raison :** adapter la protection selon l’environnement sans changer le code ; toute configuration fournie est vérifiée comme entier positif avant création du limiteur.
- **Journaux :** les erreurs sont résumées par étape et nom/code d’erreur uniquement. Les messages d’erreur bruts ne sont jamais journalisés, car ils peuvent contenir des coordonnées ou d’autres données personnelles. Le code Prisma (par exemple `P1001`) est conservé quand disponible.
- **Rendu :** l’attribut `data-scroll-behavior="smooth"` est placé sur `<html>` pour déclarer le comportement de défilement déjà utilisé et supprimer l’avertissement de Next.js.

## 2026-12-18 — Préparation du déploiement Vercel

- **Choix :** conserver `postinstall` à `prisma generate`, rendre le client Prisma paresseux avec `getDb()` et garder les clients Resend et Upstash ou les appels Turnstile hors de l’initialisation du build.
- **Alternatives écartées :** instancier Prisma à l’import du module de données ou exécuter les migrations pendant `next build`.
- **Raison :** Vercel doit pouvoir générer les pages sans secrets ni disponibilité de Neon, Resend, Upstash ou Cloudflare. Les dépendances externes sont créées ou appelées uniquement lors d’une soumission réelle ; la migration Neon reste une opération explicite avec `prisma migrate deploy`.
- **Choix :** centraliser `NEXT_PUBLIC_SITE_URL` dans `src/content/societe.ts`, avec `https://tantalecorp.com` comme valeur de repli, et appliquer cette URL comme base Open Graph via `metadataBase`.
- **Alternatives écartées :** dupliquer l’URL dans les composants ou exiger une variable absente dans tous les environnements.
- **Raison :** conserver une configuration publique unique tout en permettant un build sans fichier `.env`.
- **CI :** les variables nécessaires au build sont renseignées dans le workflow avec des valeurs fictives explicitement sans secret. Le fichier `.env.example` reste la liste complète des noms, sans aucune valeur réelle.

## 2026-12-19 — Référencement, sécurité et recette navigateur

- **Choix :** chaque page publique déclare une URL canonique et des métadonnées françaises Open Graph/Twitter. Le sitemap et robots.txt contiennent les seules routes publiques. Les images Open Graph et Twitter partagent une composition `next/og` utilisant le logo et la police Sora locaux.
- **Alternatives écartées :** charger l’image ou la police depuis une ressource tierce, ou inclure routes internes dans l’indexation.
- **Raison :** garder les cartes de partage générées au build sans requête externe et publier uniquement les contenus confirmés. Les données JSON-LD d’organisation excluent les coordonnées non renseignées.
- **Choix :** définir X-Content-Type-Options, Referrer-Policy, Permissions-Policy et X-Frame-Options ; déployer le CSP sous `Content-Security-Policy-Report-Only`.
- **Alternatives écartées :** passer directement le CSP en blocage avant d’avoir observé les scripts Next.js, Motion et le widget Turnstile.
- **Raison :** les rapports permettent de repérer les ressources légitimes à autoriser sans empêcher le rendu pendant la recette. Après validation des rapports et de Turnstile, convertir le nom d’en-tête en `Content-Security-Policy`, réduire les sources et vérifier tous les parcours avant déploiement.
- **Tests :** Playwright utilise Chromium desktop et le profil mobile Pixel, avec `@axe-core/playwright`. Les scénarios ne réalisent que la validation côté navigateur et n’appellent pas l’action qui écrit dans Prisma. Le job CI est activable par `RUN_PLAYWRIGHT=true` et ne reçoit que des variables factices.
- **Exploitation :** les responsabilités des services, journaux, migrations de production, restauration, purge et gestion du domaine sont documentées dans `docs/exploitation.md`.
- **Images sociales :** Next.js 16 fournit les images de partage par les routes de fichiers `opengraph-image` et `twitter-image`, sans suffixe `.png` garanti. Satori ne prend pas en charge le WOFF2 produit par `next/font` ni les polices variables ; ces routes utilisent donc une instance statique Sora 600 locale, conservée avec sa licence OFL.
- **Alternatives écartées :** dupliquer un chemin `.png` non servi, ou demander la police à une ressource distante lors du rendu.
- **Raison :** les métadonnées automatiques de Next.js pointent vers les routes réellement servies, et la police Sora est rendue sans dépendance réseau, y compris pendant la génération de l’image.
