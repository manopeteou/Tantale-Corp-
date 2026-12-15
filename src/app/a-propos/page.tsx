// Cette route présente le point d’entrée À propos prévu par le blueprint.
// Son contenu reste volontairement provisoire jusqu’à la phase de contenus.
import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/layout/PagePlaceholder";
import { societeContent } from "@/content/societe";

export const metadata: Metadata = societeContent.pages.aPropos.metadata;

/**
 * Affiche le titre et l’état provisoire de la route À propos.
 *
 * @returns Le contenu minimal de la page À propos.
 */
export default function AProposPage(): React.JSX.Element {
  return <PagePlaceholder title={societeContent.pages.aPropos.heading} />;
}
