// Cette route présente le point d’entrée Approche prévu par le blueprint.
// Son contenu reste volontairement provisoire jusqu’à la phase de contenus.
import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/layout/PagePlaceholder";
import { societeContent } from "@/content/societe";

export const metadata: Metadata = societeContent.pages.approche.metadata;

/**
 * Affiche le titre et l’état provisoire de la route Approche.
 *
 * @returns Le contenu minimal de la page Approche.
 */
export default function ApprochePage(): React.JSX.Element {
  return <PagePlaceholder title={societeContent.pages.approche.heading} />;
}
