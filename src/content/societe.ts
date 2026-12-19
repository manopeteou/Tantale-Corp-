// Ce fichier centralise l’identité, la navigation et les libellés communs du site.
// Les coordonnées d’entreprise sont lues depuis les variables d’environnement publiques.

const taglineLines = ["L'élément clé de votre", "transformation digitale."];

/**
 * Contenus français partagés dans l’en-tête, le pied de page et les pages.
 */
export const societeContent = {
  name: "Tantale Corp",
  location: "Lomé (Togo)",
  structuredAddress: {
    locality: "Lomé",
    country: "Togo",
  },
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://tantalecorp.com",
  description:
    "Tantale Corp accompagne les entreprises et les organisations dans leur passage au numérique.",
  tagline: taglineLines.join(" "),
  taglineLines,
  headerLogoAlt: "Tantale Corp, accueil",
  footerLogoAlt: "Tantale Corp",
  skipLink: "Aller au contenu",
  navigationLabel: "Navigation principale",
  footerNavigationLabel: "Navigation de pied de page",
  legalNavigationLabel: "Informations légales",
  contactRegionLabel: "Coordonnées",
  mobileMenuTitle: "Menu de navigation",
  mobileMenuDescription: "Choisissez une page du site.",
  openMenuLabel: "Ouvrir le menu de navigation",
  closeMenuLabel: "Fermer le menu de navigation",
  contactAction: "Nous contacter",
  phoneLabel: "Téléphone",
  emailLabel: "E-mail",
  addressLabel: "Adresse",
  whatsappLabel: "Contacter Tantale Corp sur WhatsApp",
  contactDetailsTitle: "Circuit de contact",
  contactActionsLabel: "Actions de contact",
  phoneActionLabel: "Appeler",
  whatsappActionLabel: "WhatsApp",
  copyPhoneLabel: "Copier",
  copyPhoneAriaPrefix: "Copier le numéro",
  copyPhoneSuccess: "Numéro copié.",
  copyPhoneError: "Impossible de copier le numéro.",
  phoneAriaPrefix: "Appeler Tantale Corp au",
  emailAriaPrefix: "Envoyer un e-mail à Tantale Corp à l'adresse",
  addressAriaPrefix: "Afficher l'adresse de Tantale Corp sur Google Maps",
  copyrightSymbol: "©",
  navigation: [
    { href: "/", label: "Accueil" },
    { href: "/services", label: "Services" },
    { href: "/approche", label: "Notre approche" },
    { href: "/a-propos", label: "À propos" },
    { href: "/contact", label: "Contact" },
  ],
  legalNavigation: [
    { href: "/mentions-legales", label: "Mentions légales" },
    { href: "/confidentialite", label: "Confidentialité" },
  ],
};
