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
