# `lib/`

Ce dossier regroupe les hooks et utilitaires partagés de l’application.
`db.ts` partage Prisma Client, `validation.ts` est l’unique schéma Zod,
`contact-submission.ts` orchestre les contrôles et `ratelimit.ts` protège le formulaire.
Ne jamais enregistrer l’adresse IP ni journaliser les champs d’une demande.
`social-image.tsx` compose les images `next/og` avec les ressources de marque locales.
