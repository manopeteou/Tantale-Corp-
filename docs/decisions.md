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
