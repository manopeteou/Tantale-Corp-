// Cette route présente le point d’entrée Services prévu par le blueprint.
// Son contenu reste volontairement provisoire jusqu’à la phase de contenus.
import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/layout/PagePlaceholder";
import { societeContent } from "@/content/societe";

export const metadata: Metadata = societeContent.pages.services.metadata;

/**
 * Affiche le titre et l’état provisoire de la route Services.
 *
 * @returns Le contenu minimal de la page Services.
 */
export default function ServicesPage(): React.JSX.Element {
  return <PagePlaceholder title={societeContent.pages.services.heading} />;
}
