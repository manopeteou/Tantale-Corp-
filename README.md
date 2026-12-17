# Tantale Corp

Site vitrine Next.js de Tantale Corp, structuré selon le blueprint technique.

## Commandes

- `npm run dev` : démarrer le serveur de développement.
- `npm run lint` : vérifier ESLint.
- `npm run typecheck` : vérifier les types TypeScript.
- `npm test` : exécuter les tests de validation et de traitement des demandes.
- `npm run db:generate` : générer Prisma Client depuis le schéma.
- `npm run db:migrate` : créer/appliquer une migration avec `DIRECT_URL`.
- `npm run purge:requests` : supprimer les demandes de plus de 12 mois avec `DATABASE_URL` (Node.js 22.9 ou supérieur).
- `npm run format` : formater les fichiers de l’application et de configuration.
- `npm run build` : construire l’application pour la production.

Les textes et métadonnées se trouvent dans `src/content/`. Les coordonnées publiques sont à renseigner dans les variables `NEXT_PUBLIC_*` décrites dans `.env.example`.

Les variables `DATABASE_URL` et `DIRECT_URL` doivent pointer respectivement vers les URL Neon poolée (application) et directe (migrations). La commande de migration charge les variables locales depuis `.env.local` sans les afficher ; les secrets du formulaire restent dans l’environnement serveur.

La purge de conservation peut être lancée manuellement avec `npm run purge:requests` depuis un environnement Node.js 22.9+ configuré. Elle charge `.env.local` si le fichier existe, sans en afficher les valeurs, et supprime uniquement les demandes antérieures à douze mois ; planifier son exécution régulière sur la plateforme d’hébergement avant la mise en ligne.

Les dépendances sont verrouillées dans `package-lock.json`.
