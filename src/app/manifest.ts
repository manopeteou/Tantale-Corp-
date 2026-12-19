// Ce manifeste configure l’ajout du site à l’écran d’accueil.
// Ses icônes réutilisent l’icône de marque fournie dans public/logos/.
import type { MetadataRoute } from "next";

import { societeContent } from "@/content/societe";

/**
 * Décrit le manifeste web à partir de l’identité publique de la société.
 *
 * @returns Les informations installables et icônes fournies par Next.js.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: societeContent.name,
    short_name: societeContent.name,
    description: societeContent.description,
    start_url: "/",
    display: "standalone",
    background_color: "#0A1A44",
    theme_color: "#0A1A44",
    icons: [
      {
        src: "/icon.png",
        sizes: "260x260",
        type: "image/png",
      },
    ],
  };
}
