// Cette convention fournit à Twitter une image de partage cohérente avec Open Graph.
// Le rendu partagé évite de maintenir deux compositions de marque divergentes.
import {
  createSocialImageResponse,
  socialImageAlt,
  socialImageSize,
} from "@/lib/social-image";

export const alt = socialImageAlt;
export const size = socialImageSize;
export const contentType = "image/png";
export const runtime = "nodejs";

/**
 * Génère l’image de la carte Twitter à partir de la composition sociale commune.
 *
 * @returns Une réponse PNG générée par next/og.
 */
export default function TwitterImage(): Promise<Response> {
  return createSocialImageResponse();
}
