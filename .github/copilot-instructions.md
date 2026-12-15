# Projet : site vitrine Tantale Corp

Références : docs/cahier-des-charges.md et docs/blueprint.md.
En cas de conflit, le cahier des charges l'emporte.

## Stack imposée
Next.js (App Router), TypeScript strict, Tailwind CSS, shadcn/ui, Motion,
React Hook Form + Zod, Server Actions, Prisma + PostgreSQL (Neon), Resend,
Cloudflare Turnstile, Upstash Ratelimit. N'ajoute aucune autre dépendance
sans me le demander.

## Règles
- Textes du site en français, regroupés dans src/content/. Jamais en dur dans les composants.
- N'invente aucun contenu : téléphone, e-mail, adresse, chiffres, références clients, témoignages. Utilise des valeurs à renseigner via variables d'environnement.
- Mobile d'abord (360 px minimum). Toutes les animations respectent prefers-reduced-motion.
- Accessibilité : HTML sémantique, navigation clavier, contrastes suffisants.
- Couleurs : #0A1A44, #1546A8, #38BDF8. Logos fournis dans public/logos/.
- Validation Zod côté client et côté serveur. Aucun secret dans le code.
- Composants serveur par défaut ; "use client" seulement pour l'interactivité.
- Respecte la structure de dossiers du blueprint.
- Reste dans le périmètre de la version 1 (pas de blog, pas d'espace client).

## Méthode
Travaille une phase du blueprint à la fois. À la fin de chaque phase, lance
lint, typecheck et build, puis résume ce qui est fait avant de continuer.
En cas de doute, pose la question plutôt que de supposer.

## Commentaires et documentation (obligatoire)

Le code doit pouvoir être repris par un autre développeur sans explication orale.

- Langue des commentaires : français. Noms de variables, fonctions et fichiers : anglais ou français, mais un seul choix cohérent dans tout le projet.
- Commente le POURQUOI (choix, contrainte, piège), pas le quoi évident. Pas de commentaire qui répète le code.
- Chaque fichier commence par un court commentaire de rôle (2 à 3 lignes) : à quoi il sert et où il s'insère dans le blueprint.
- Chaque composant, fonction et type exporté a un commentaire JSDoc/TSDoc : rôle, paramètres, valeur retournée, effets de bord.
- Les props des composants sont documentées une par une.
- Les parties délicates sont expliquées : animations (coût sur mobile, réduction des animations), Server Actions, validation Zod, anti-spam, limitation de débit, requêtes Prisma.
- Tout contournement ou compromis porte un commentaire `// NOTE:` (raison et condition de suppression) ; le travail à reprendre porte `// TODO:` avec la raison.
- Les variables d'environnement sont décrites dans `.env.example`, une ligne de commentaire par variable.
- Chaque dossier important de `src/` contient un court `README.md` : rôle du dossier et règles à respecter.
- Toute décision d'architecture notable est ajoutée à `docs/decisions.md` (date, choix, alternatives écartées, raison).
- Messages de commit au format Conventional Commits : `feat:`, `fix:`, `docs:`, `chore:`, `refactor:`.
- Ne jamais commenter du code mort : on le supprime.