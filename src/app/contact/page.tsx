// Cette route présente le point d’entrée Contact prévu par le blueprint.
// Le formulaire sera ajouté dans la phase de contact.
import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/layout/PagePlaceholder";
import { societeContent } from "@/content/societe";

export const metadata: Metadata = societeContent.pages.contact.metadata;

/**
 * Affiche le titre et l’état provisoire de la route Contact.
 *
 * @returns Le contenu minimal de la page Contact.
 */
export default function ContactPage(): React.JSX.Element {
  return <PagePlaceholder title={societeContent.pages.contact.heading} />;
}
