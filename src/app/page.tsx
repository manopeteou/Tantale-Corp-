// Cette page est l’accueil minimal décrit dans la phase 0 du blueprint.
// Le shell commun est fourni par layout.tsx et les textes restent dans content/.
import Image from "next/image";

import { constructionContent } from "@/content/construction";

/**
 * Affiche le logo Tantale Corp et le message provisoire de la phase 0.
 *
 * @returns La page d’accueil minimale, rendue côté serveur.
 */
export default function HomePage(): React.JSX.Element {
  return (
    <section className="flex min-h-[60vh] items-center justify-center px-4 py-12">
      <div className="flex w-full max-w-xl flex-col items-center gap-8 rounded-2xl bg-white p-8 text-center shadow-sm sm:p-12">
        <Image
          src="/logos/01_horizontal_couleur.svg"
          alt={constructionContent.logoAlt}
          width={430}
          height={140}
          priority
          className="h-auto w-full max-w-[430px]"
        />
        <h1 className="text-2xl font-semibold text-brand-navy sm:text-3xl">
          {constructionContent.message}
        </h1>
      </div>
    </section>
  );
}
