// Ce fichier regroupe les titres, libellés d’action et métadonnées des pages.
// Les valeurs servent aussi aux métadonnées Open Graph générées par chaque route.
import type { Metadata } from "next";

type PageMetadataContent = {
  /** Titre français déclaré dans la source éditoriale de la page. */
  title: string;
  /** Description française déclarée dans la source éditoriale de la page. */
  description: string;
};

/**
 * Construit les métadonnées de page et leurs champs Open Graph.
 *
 * @param page Titre et description issus du contenu éditorial.
 * @returns Les métadonnées destinées à l’App Router.
 */
export function createPageMetadata({
  title,
  description,
}: PageMetadataContent): Metadata {
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
    },
  };
}

/**
 * Contenus rédactionnels communs aux pages de l’application.
 */
export const pagesContent = {
  home: {
    metadata: {
      title: "Tantale Corp | L'élément clé de votre transformation digitale",
      description:
        "Tantale Corp accompagne les entreprises et les organisations dans leur passage au numérique.",
    },
    servicesLink: "Voir nos services",
    servicesOverviewTitle: "Nos services",
    approachOverviewTitle: "Notre approche",
    contactLink: "Nous contacter",
    callToAction:
      "Vous avez un projet digital ? Parlons-en : Tantale Corp est le partenaire technologique de votre croissance.",
  },
  about: {
    title: "À propos",
    origin:
      "Notre nom vient du tantale, un métal rare, résistant et indispensable à l'électronique moderne. Il résume notre promesse : des solutions technologiques solides, fiables et durables. (Élément chimique n° 73, symbole Ta.)",
    elementNumber: "73",
    elementSymbol: "Ta",
    elementSymbolLabel: "symbole",
    elementName: "Tantale",
    elementTypeLabel: "Élément chimique n°",
    promise: "Des solutions technologiques solides, fiables et durables.",
    metadata: {
      title: "À propos | Tantale Corp",
      description:
        "Notre nom vient du tantale, un métal rare, résistant et indispensable à l'électronique moderne.",
    },
  },
  contact: {
    title: "Contact",
    whatsappLinkLabel: "WhatsApp",
    whatsappMessage: "Bonjour Tantale Corp, j'aimerais discuter d'un projet.",
    emailSubject: "Demande d'information",
    centralCircuitLabel: "Tantale Corp, nœud central du circuit de contact",
    metadata: {
      title: "Contact | Tantale Corp",
      description:
        "Coordonnées de Tantale Corp, entreprise de services informatiques basée à Lomé (Togo).",
    },
  },
  legal: {
    title: "Mentions légales",
    metadata: {
      title: "Mentions légales | Tantale Corp",
      description: "Mentions légales de Tantale Corp.",
    },
  },
  privacy: {
    title: "Confidentialité",
    metadata: {
      title: "Confidentialité | Tantale Corp",
      description:
        "Données collectées par le formulaire de contact, finalité, consentement, durée de conservation et droits des personnes.",
    },
  },
};
