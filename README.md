# Tantale Corp

Site vitrine Next.js de Tantale Corp, structuré selon le blueprint technique.

## Commandes

- `npm run dev` : démarrer le serveur de développement.
- `npm run lint` : vérifier ESLint.
- `npm run typecheck` : vérifier les types TypeScript.
- `npm test` : exécuter les tests de validation et de traitement des demandes.
- `npm run test:e2e` : exécuter les tests Playwright desktop et mobile.
- `npm run db:generate` : générer Prisma Client depuis le schéma.
- `npm run db:migrate` : créer/appliquer une migration avec `DIRECT_URL`.
- `npm run purge:requests` : supprimer les demandes de plus de 12 mois avec `DATABASE_URL` (Node.js 22.9 ou supérieur).
- `npm run format` : formater les fichiers de l’application et de configuration.
- `npm run build` : construire l’application pour la production.
- `npx playwright install chromium` : installer Chromium pour les tests navigateur.

Les textes et métadonnées se trouvent dans `src/content/`. Les coordonnées publiques sont à renseigner dans les variables `NEXT_PUBLIC_*` décrites dans `.env.example`.

Les variables `DATABASE_URL` et `DIRECT_URL` doivent pointer respectivement vers les URL Neon poolée (application) et directe (migrations). La commande de migration charge les variables locales depuis `.env.local` sans les afficher ; les secrets du formulaire restent dans l’environnement serveur.

La purge de conservation peut être lancée manuellement avec `npm run purge:requests` depuis un environnement Node.js 22.9+ configuré. Elle charge `.env.local` si le fichier existe, sans en afficher les valeurs, et supprime uniquement les demandes antérieures à douze mois ; planifier son exécution régulière sur la plateforme d’hébergement avant la mise en ligne.

Les dépendances sont verrouillées dans `package-lock.json`.

## Déploiement sur Vercel

1. Importer le dépôt dans Vercel et conserver la commande de build `npm run build`.
2. Renseigner les variables suivantes dans les paramètres du projet, sans les placer dans Git :
   - `DATABASE_URL` : URL PostgreSQL Neon poolée utilisée par l’application.
   - `DIRECT_URL` : URL PostgreSQL Neon directe utilisée uniquement par Prisma Migrate.
   - `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `RESEND_FROM_EMAIL`.
   - `TURNSTILE_SECRET_KEY`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY`.
   - `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`.
   - `NEXT_PUBLIC_EMAIL`, `NEXT_PUBLIC_PHONE`, `NEXT_PUBLIC_ADDRESS`, `NEXT_PUBLIC_WHATSAPP`.
   - `NEXT_PUBLIC_SITE_URL`, avec `https://tantalecorp.com` comme valeur de repli.
   - `RATE_LIMIT_MAX`, `RATE_LIMIT_WINDOW_MIN` : valeurs optionnelles, sans valeur elles utilisent 5 demandes par heure en production et 50 en développement.
3. Appliquer les migrations hors du build avec `npx prisma migrate deploy`, à l’aide de `DATABASE_URL` et `DIRECT_URL`.
4. Planifier `npm run purge:requests` sur l’environnement configuré pour supprimer les demandes antérieures à 12 mois.

Le build ne se connecte pas à Neon, ne crée pas de client Resend ou Upstash et n’appelle pas Turnstile. Les variables restent décrites sans valeur dans `.env.example`.

## Référencement, tests et exploitation

Les routes publiques ont des URL canoniques, des métadonnées Open Graph/Twitter, une image de partage générée et sont listées dans le sitemap. Les tests Playwright vérifient la navigation, le formulaire côté navigateur, les métadonnées, le sitemap, les pages d’erreur et les problèmes d’accessibilité sérieux ou critiques sur les pages principales.

Le job Playwright du workflow GitHub Actions est optionnel : l’activer avec la variable de dépôt `RUN_PLAYWRIGHT=true`. Il utilise des coordonnées factices et ne soumet pas de demande.

Consulter [docs/exploitation.md](./docs/exploitation.md) pour les rôles des services, la procédure de migration de production, la purge des demandes, la restauration et le renouvellement du domaine.
