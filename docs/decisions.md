# Décisions d’architecture

## 2026-12-15 — Initialisation du socle

- **Choix :** Next.js App Router, TypeScript strict, Tailwind CSS 4 et configuration shadcn/ui sans composant importé.
- **Alternatives écartées :** initialiser les routes et intégrations métier dès cette phase.
- **Raison :** limiter le périmètre à la phase 0 du blueprint ; les pages métier et dépendances correspondantes viendront dans leurs phases respectives.

## 2026-12-15 — Identité et navigation du site

- **Choix :** charger Inter via `next/font`, appliquer la charte par variables CSS et partager un shell serveur avec un en-tête client uniquement pour l’état actif et le menu Sheet. Les effets restent de simples transitions CSS, neutralisées par `prefers-reduced-motion`.
- **Alternatives écartées :** charger la police depuis le navigateur, ou rendre tout le shell interactif.
- **Raison :** auto-héberger la police, conserver les pages et le pied de page côté serveur, et limiter le JavaScript à l’interaction requise pour le menu mobile.
