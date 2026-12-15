// Cette route présente le point d’entrée Confidentialité prévu au blueprint.
// Son contenu légal sera renseigné et validé avant la phase de mise en ligne.
import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/layout/PagePlaceholder";
import { societeContent } from "@/content/societe";

export const metadata: Metadata = societeContent.pages.confidentialite.metadata;

/**
 * Affiche le titre et l’état provisoire de la page Confidentialité.
 *
 * @returns Le contenu minimal de la page Confidentialité.
 */
export default function ConfidentialitePage(): React.JSX.Element {
  return (
    <PagePlaceholder title={societeContent.pages.confidentialite.heading} />
  );
}
