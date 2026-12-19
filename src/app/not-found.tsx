// Cette page affiche le secours 404 partagé par les routes inconnues.
// Les textes et les chemins de récupération restent centralisés dans les composants de feedback.
import type { Metadata } from "next";

import { SiteError } from "@/components/feedback/SiteError";
import { errorContent } from "@/content/errors";
import { societeContent } from "@/content/societe";

export const metadata: Metadata = {
  title: `${errorContent.notFound.title} | ${societeContent.name}`,
  robots: {
    index: false,
    follow: true,
  },
};

/**
 * Affiche une page 404 avec des chemins de retour vers les pages utiles.
 *
 * @returns L’état 404 rendu par le layout partagé.
 */
export default function NotFound(): React.JSX.Element {
  return <SiteError variant="notFound" />;
}
