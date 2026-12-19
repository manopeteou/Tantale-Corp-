// Cette convention génère l’image Open Graph à partir de l’identité du site.
// La police Sora et le logo local évitent toute requête externe à la génération.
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
 * Génère l’image utilisée lors du partage sur les plateformes sociales.
 *
 * @returns Une image PNG avec le logo, le nom, l’accroche et les couleurs de marque.
 */
export default function OpenGraphImage(): Promise<Response> {
  return createSocialImageResponse();
}
