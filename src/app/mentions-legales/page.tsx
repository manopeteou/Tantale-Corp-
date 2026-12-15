// Cette route présente le point d’entrée des mentions légales prévu au blueprint.
// Son contenu légal sera renseigné et validé avant la phase de mise en ligne.
import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/layout/PagePlaceholder";
import { societeContent } from "@/content/societe";

export const metadata: Metadata = societeContent.pages.mentionsLegales.metadata;

/**
 * Affiche le titre et l’état provisoire des mentions légales.
 *
 * @returns Le contenu minimal de la page Mentions légales.
 */
export default function MentionsLegalesPage(): React.JSX.Element {
  return (
    <PagePlaceholder title={societeContent.pages.mentionsLegales.heading} />
  );
}
