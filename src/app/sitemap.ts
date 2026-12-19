// Ce fichier déclare les routes publiques dans le sitemap du site.
// Les pages utilitaires et les routes de traitement ne sont pas indexées.
import type { MetadataRoute } from "next";

import { societeContent } from "@/content/societe";

/**
 * Retourne les URL publiques destinées à l’indexation.
 *
 * @returns Le sitemap statique des pages éditoriales et légales.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/services",
    "/approche",
    "/a-propos",
    "/contact",
    "/mentions-legales",
    "/confidentialite",
  ];

  return paths.map((path) => ({
    url: new URL(path, societeContent.siteUrl).toString(),
  }));
}
