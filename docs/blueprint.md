# Blueprint technique – Site vitrine Tantale Corp

Version 1.0, 14 décembre 2026

## 1. Architecture

Une seule application Next.js. Les pages sont pré-rendues pour la rapidité et le référencement ; seul l'envoi du formulaire s'exécute côté serveur.

| Couche | Rôle | Outils |
| --- | --- | --- |
| Navigateur | Pages, animations, formulaire | React, Tailwind CSS, Motion |
| Serveur | Validation, anti-spam, enregistrement | Server Actions, Zod, Turnstile, Upstash |
| Données | Demandes de contact | Prisma, PostgreSQL sur Neon |
| Notification | E-mail à l'équipe et accusé de réception | Resend |
| Exploitation | Hébergement, statistiques, erreurs | Vercel, Umami, Sentry |

## 2. Arborescence du site

```
/                    Accueil
/services            Les cinq services
/approche            Écouter, concevoir, accompagner
/a-propos            Le nom, les valeurs
/contact             Formulaire et coordonnées
/mentions-legales
/confidentialite
```

## 3. Vues et animations

| Vue | Blocs | Effet dynamique |
| --- | --- | --- |
| Accueil | Héro, aperçu des services, appel à l'action | Impulsions lumineuses sur des circuits, réactives au pointeur |
| Services | Cinq tuiles et panneau de détail | La tuile choisie s'agrandit et affiche le service |
| Approche | Trois étapes | Un tracé de circuit relie les étapes au défilement |
| À propos | Tuile « 73 Ta » | La tuile se dessine et explique le nom |
| Contact | Formulaire | États d'envoi, confirmation animée |

Règle : un effet fort par vue, désactivé si la réduction des animations est demandée.

## 4. Structure du code

```
src/
  app/
    layout.tsx
    page.tsx
    services/page.tsx
    approche/page.tsx
    a-propos/page.tsx
    contact/page.tsx
    contact/actions.ts
    mentions-legales/page.tsx
    confidentialite/page.tsx
    sitemap.ts
    robots.ts
  components/
    layout/        Header, Footer, BoutonWhatsApp
    hero/          CircuitCanvas
    services/      TuileElement, DetailService
    approche/      Parcours
    contact/       FormulaireContact
    ui/            composants shadcn
  content/         services.ts, societe.ts
  lib/             db.ts, mail.ts, validation.ts, ratelimit.ts
prisma/
  schema.prisma
public/
  logos/
```

Tous les textes sont dans `content/`, pour les modifier sans toucher aux composants.

## 5. Modèle de données

```prisma
model DemandeContact {
  id        String   @id @default(cuid())
  nom       String
  email     String?
  telephone String?
  service   String
  message   String
  consentAt DateTime
  statut    Statut   @default(NOUVELLE)
  createdAt DateTime @default(now())
}

enum Statut {
  NOUVELLE
  EN_COURS
  TRAITEE
}
```

Règle de validation : au moins un e-mail ou un téléphone.

## 6. Parcours d'une demande

1. Le visiteur remplit le formulaire et donne son consentement.
2. Zod vérifie les champs dans le navigateur, puis à nouveau sur le serveur.
3. Le serveur contrôle le jeton Turnstile et la limite d'envois.
4. La demande est enregistrée dans la base.
5. Resend notifie l'équipe et, si un e-mail est fourni, le visiteur.
6. En cas d'échec, le formulaire garde la saisie et propose WhatsApp.

## 7. Variables d'environnement

```
DATABASE_URL
RESEND_API_KEY
CONTACT_TO_EMAIL
TURNSTILE_SITE_KEY
TURNSTILE_SECRET_KEY
UPSTASH_REDIS_REST_URL
UPSTASH_REDIS_REST_TOKEN
NEXT_PUBLIC_WHATSAPP
```

## 8. Plan de développement

| Phase | Travail | Terminé quand |
| --- | --- | --- |
| 0. Socle | Dépôt, Next.js, Tailwind, intégration continue | Une page vide est déployée |
| 1. Identité | Couleurs, polices, logos, en-tête, pied de page | La navigation fonctionne sur mobile |
| 2. Contenus | Toutes les pages, sans animation | Les textes sont validés |
| 3. Mouvement | Héro, tuiles, parcours, transitions | Fluide sur un téléphone d'entrée de gamme |
| 4. Formulaire | Base, validation, e-mails, anti-spam | Une demande réelle arrive à l'équipe |
| 5. Mise en ligne | SEO, tests, domaine, mentions légales | Critères du cahier des charges atteints |
