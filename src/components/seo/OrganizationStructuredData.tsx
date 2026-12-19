// Ce composant expose les seules données d’organisation confirmées ou configurées.
// Il est utilisé sur l’accueil pour les résultats enrichis des moteurs de recherche.
import { societeContent } from "@/content/societe";

/**
 * Construit les données structurées JSON-LD sans émettre les coordonnées absentes.
 *
 * @returns Le script Organization avec les informations publiques disponibles.
 */
export function OrganizationStructuredData(): React.JSX.Element {
  const email = process.env.NEXT_PUBLIC_EMAIL?.trim();
  const telephone = process.env.NEXT_PUBLIC_PHONE?.trim();
  const streetAddress = process.env.NEXT_PUBLIC_ADDRESS?.trim();
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: societeContent.name,
    url: societeContent.siteUrl,
    logo: new URL(
      "/logos/04_icone_couleur.svg",
      societeContent.siteUrl,
    ).toString(),
    address: {
      "@type": "PostalAddress",
      ...(streetAddress ? { streetAddress } : {}),
      addressLocality: societeContent.structuredAddress.locality,
      addressCountry: societeContent.structuredAddress.country,
    },
    ...(email ? { email } : {}),
    ...(telephone ? { telephone } : {}),
  };
  const jsonLd = JSON.stringify(organization).replace(/</gu, "\\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: jsonLd }}
    />
  );
}
