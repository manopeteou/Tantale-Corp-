// Ce fichier regroupe les messages français affichés par les routes d’erreur.
// Les interfaces de secours partagent ces textes et les actions de navigation.

/**
 * Textes éditoriaux des états 404 et des erreurs inattendues.
 */
export const errorContent = {
  notFound: {
    title: "Page introuvable",
    description: "La page demandée n’existe pas ou n’est plus disponible.",
  },
  runtime: {
    title: "Une erreur est survenue",
    description:
      "Le contenu n’a pas pu être affiché. Vous pouvez réessayer ou nous contacter.",
  },
  global: {
    title: "Le site rencontre un problème",
    description:
      "La page n’a pas pu être affichée. Vous pouvez réessayer ou nous contacter.",
  },
  homeAction: "Retour à l’accueil",
  contactAction: "Nous contacter",
  retryAction: "Réessayer",
};
