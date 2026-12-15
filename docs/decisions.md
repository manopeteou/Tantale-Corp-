# Décisions d’architecture

## 2026-12-15 — Initialisation du socle

- **Choix :** Next.js App Router, TypeScript strict, Tailwind CSS 4 et configuration shadcn/ui sans composant importé.
- **Alternatives écartées :** initialiser les routes et intégrations métier dès cette phase.
- **Raison :** limiter le périmètre à la phase 0 du blueprint ; les pages métier et dépendances correspondantes viendront dans leurs phases respectives.
