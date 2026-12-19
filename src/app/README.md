# `app/`

Ce dossier contient les routes App Router et le shell HTML partagé.
Les pages restent des composants serveur, avec contenus et métadonnées dans `src/content/`.
Les polices et variables CSS de mouvement sont appliquées depuis le layout ;
les composants animés respectent la préférence de réduction du mouvement.
`contact/actions.ts` vérifie honeypot, limitation, Turnstile et Zod avant Prisma ;
les erreurs exposées restent génériques et aucun champ personnel n’est journalisé.
Les fichiers `sitemap.ts`, `robots.ts`, les icônes et les images sociales définissent
les métadonnées publiques ; `not-found.tsx` et les boundaries gèrent les états d’erreur.
