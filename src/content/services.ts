// Ce fichier contient les descriptions et symboles d’affichage des cinq services.
// Les pages et tuiles consomment ces données sans ajouter de promesses.

/**
 * Libellés et descriptions des services de Tantale Corp.
 */
export const servicesContent = {
  pageTitle: "Services",
  overviewTitle: "Nos services",
  actionLabel: "Discuter de ce service",
  items: [
    {
      id: "conseil-it",
      order: 1,
      symbol: "Ci",
      title: "Conseil en technologies de l'information",
      description:
        "Nous analysons vos besoins et vous aidons à choisir les bons outils et la bonne stratégie digitale.",
    },
    {
      id: "digitalisation",
      order: 2,
      symbol: "Dp",
      title: "Digitalisation des processus",
      description:
        "Nous transformons vos procédures papier ou manuelles en processus numériques simples, rapides et mieux maîtrisés.",
    },
    {
      id: "applications-mobiles",
      order: 3,
      symbol: "Ma",
      title: "Développement d'applications mobiles",
      description:
        "Des applications adaptées à vos usages et à ceux de vos clients.",
    },
    {
      id: "developpement-web",
      order: 4,
      symbol: "Wb",
      title: "Développement web",
      description:
        "Sites internet et applications web sur mesure, professionnels et faciles à utiliser.",
    },
    {
      id: "systemes-reseaux",
      order: 5,
      symbol: "Sr",
      title: "Gestion de systèmes informatiques et de réseaux",
      description:
        "Installation, administration et suivi de votre infrastructure pour garantir sa disponibilité et sa sécurité.",
    },
  ],
  metadata: {
    title: "Services | Tantale Corp",
    description:
      "Conseil en technologies de l'information, digitalisation des processus, développement d'applications mobiles et web, gestion de systèmes informatiques et de réseaux.",
    path: "/services",
  },
};
