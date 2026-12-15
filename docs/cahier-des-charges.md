# Cahier des charges – Site vitrine Tantale Corp

Version 1.0, 14 décembre 2026

## 1. Contexte

Tantale Corp est une entreprise de services informatiques basée à Lomé (Togo). Elle accompagne les entreprises et les organisations dans leur passage au numérique. Sa signature : « L'élément clé de votre transformation digitale ».

## 2. Objectifs

- Présenter l'entreprise et ses cinq services de façon claire.
- Inspirer confiance avec une image moderne, solide et cohérente avec la marque.
- Générer des demandes de contact et de devis.
- Démontrer le savoir-faire technique de l'entreprise à travers le site lui-même.

## 3. Cibles

- PME et commerçants qui veulent gagner en visibilité ou digitaliser leurs procédures.
- Organisations, associations et institutions.
- Porteurs de projet qui cherchent une application web ou mobile.

## 4. Périmètre

### Inclus dans la version 1

| Page | Contenu | Priorité |
| --- | --- | --- |
| Accueil | Accroche, aperçu des services, appel à l'action | Indispensable |
| Services | Conseil IT, digitalisation, mobile, web, systèmes et réseaux | Indispensable |
| Notre approche | Écouter, concevoir, accompagner | Indispensable |
| À propos | Origine du nom, valeurs, équipe | Souhaitable |
| Contact | Formulaire, WhatsApp, e-mail, adresse | Indispensable |
| Mentions légales et confidentialité | Éditeur, hébergeur, traitement des données | Indispensable |

### Hors périmètre (version 2 possible)

- Blog et études de cas.
- Espace client, paiement en ligne.
- Version anglaise.
- Interface d'administration des contenus.

## 5. Fonctionnalités

- Navigation entre les vues avec transitions fluides et URL propres.
- Héro animé inspiré des circuits du logo.
- Services présentés en tuiles interactives, sur le modèle du tableau périodique.
- Parcours animé en trois étapes pour l'approche.
- Formulaire : nom, contact, service souhaité, message, consentement.
- Protection anti-spam, message de confirmation et notification à l'équipe.
- Bouton WhatsApp accessible sur toutes les pages.

## 6. Charte graphique

| Élément | Valeur |
| --- | --- |
| Bleu nuit | #0A1A44 |
| Bleu | #1546A8 |
| Cyan | #38BDF8 |
| En-tête sur fond clair | Logo 01 horizontal couleur |
| En-tête sur fond sombre | Logo 02 horizontal fond sombre |
| Favicon | Logo 04 icône couleur |

Ton rédactionnel : clair, direct, sans jargon, en français.

## 7. Exigences non fonctionnelles

- **Mobile d'abord** : lisible et utilisable dès 360 px de large.
- **Performance** : score Lighthouse mobile d'au moins 90 ; contenu principal affiché en moins de 2,5 s.
- **Connexions lentes** : animations légères et images optimisées.
- **Accessibilité** : niveau WCAG 2.2 AA visé, navigation au clavier, respect de la réduction des animations.
- **Référencement** : titres et descriptions par page, sitemap, données structurées d'entreprise locale.
- **Sécurité** : HTTPS, validation côté serveur, secrets hors du code, limitation du débit sur le formulaire.
- **Navigateurs** : versions récentes de Chrome, Safari, Firefox et Edge.

## 8. Contraintes légales

Le formulaire collecte des données personnelles. La loi togolaise n° 2019-014 du 29 octobre 2019 s'applique, sous le contrôle de l'IPDCP.

- Vérifier la déclaration préalable du traitement auprès de l'IPDCP.
- Vérifier les conditions de transfert hors du Togo, les hébergeurs envisagés étant à l'étranger.
- Recueillir le consentement et publier une politique de confidentialité.
- Fixer une durée de conservation des demandes (proposition : 12 mois).

Ces points sont à confirmer avec un juriste ou avec l'IPDCP.

## 9. Stack technique

| Besoin | Choix recommandé | Alternative |
| --- | --- | --- |
| Framework | Next.js (App Router) | Astro |
| Langage | TypeScript |  |
| Styles | Tailwind CSS | CSS Modules |
| Composants | shadcn/ui | Radix UI |
| Animations | Motion (ex-Framer Motion) | GSAP |
| Fond animé | Canvas ou SVG | React Three Fiber, si la 3D est voulue |
| Icônes | Lucide |  |
| Formulaire | React Hook Form et Zod |  |
| Envoi serveur | Server Actions | Route Handlers |
| Base de données | PostgreSQL sur Neon | Supabase |
| ORM | Prisma | Drizzle |
| E-mails | Resend et React Email | Brevo |
| Anti-spam | Cloudflare Turnstile | Champ piège (honeypot) |
| Limitation du débit | Upstash Ratelimit |  |
| Hébergement | Vercel (offre payante pour un usage commercial) | Netlify, Cloudflare |
| Statistiques | Umami ou Plausible | Vercel Analytics |
| Suivi des erreurs | Sentry |  |
| Qualité | ESLint, Prettier | Biome |
| Tests | Vitest et Playwright |  |
| Code et déploiement | GitHub et GitHub Actions | GitLab |
| Maquettes | Figma |  |

## 10. Livrables

- Maquettes mobile et ordinateur.
- Code source sur un dépôt Git appartenant à Tantale Corp.
- Site en ligne sur le nom de domaine de l'entreprise.
- Guide de mise à jour et accès aux comptes.

## 11. Planning indicatif

| Phase | Contenu | Durée |
| --- | --- | --- |
| 1. Cadrage | Validation du cahier des charges, contenus | 3 jours |
| 2. Design | Arborescence, maquettes | 1 semaine |
| 3. Développement | Pages, animations, formulaire | 2 semaines |
| 4. Recette | Tests, corrections, performance | 4 jours |
| 5. Mise en ligne | Domaine, déploiement, passation | 1 jour |

## 12. Critères de validation

- Toutes les pages indispensables sont en ligne et lisibles sur mobile.
- Une demande envoyée par le formulaire est enregistrée et notifiée.
- Les seuils de performance et d'accessibilité sont atteints.
- Les contenus sont relus et approuvés par Tantale Corp.

## 13. À fournir ou à décider

- Téléphone, WhatsApp, e-mail et adresse : à fournir.
- Nom de domaine : à choisir.
- Budget et date de mise en ligne : à définir.
- Photos de l'équipe et réalisations : à fournir si disponibles.
- Responsable de la validation : à désigner.
