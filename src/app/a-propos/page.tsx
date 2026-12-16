// Cette route présente l’origine du nom et la promesse fournie par Tantale Corp.
// La tuile « 73 Ta » reste en HTML/CSS et son contour se dessine avec Motion.
import type { Metadata } from "next";

import { TuileTantale } from "@/components/about/TuileTantale";
import { PageTitle } from "@/components/ui/PageTitle";
import { Reveal } from "@/components/ui/Reveal";
import { createPageMetadata, pagesContent } from "@/content/pages";

export const metadata: Metadata = createPageMetadata(
  pagesContent.about.metadata,
);

/**
 * Affiche l’origine du nom et la tuile HTML/CSS de l’élément Ta.
 *
 * @returns Le contenu de la page À propos.
 */
export default function AProposPage(): React.JSX.Element {
  const content = pagesContent.about;

  return (
    <Reveal className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <section className="grid gap-10 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <PageTitle
            lines={[content.title]}
            className="text-3xl font-semibold text-brand-navy sm:text-4xl"
          />
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-700">
            {content.origin}
          </p>
          <p className="mt-6 max-w-3xl text-xl font-semibold leading-relaxed text-brand-blue">
            {content.promise}
          </p>
        </div>
        <TuileTantale
          id="tuile-tantale"
          ariaLabel={`${content.elementTypeLabel} ${content.elementNumber}, ${content.elementSymbolLabel} ${content.elementSymbol}`}
          number={
            <>
              {content.elementTypeLabel} {content.elementNumber}
            </>
          }
          symbol={content.elementSymbol}
          name={content.elementName}
        />
      </section>
    </Reveal>
  );
}
