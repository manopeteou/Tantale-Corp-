// Ce fichier indique aux robots les règles d’accès et l’emplacement du sitemap.
// Toutes les pages publiques restent explorables par défaut.
import type { MetadataRoute } from "next";

import { societeContent } from "@/content/societe";

/**
 * Autorise l’exploration du site et référence son sitemap.
 *
 * @returns Les directives robots générées par Next.js.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: new URL("/sitemap.xml", societeContent.siteUrl).toString(),
  };
}
