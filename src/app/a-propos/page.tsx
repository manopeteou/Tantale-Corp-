// Cette route présente l’origine du nom et la promesse fournie par Tantale Corp.
// La tuile « 73 Ta » est dessinée en HTML et CSS sans asset ni animation.
import type { Metadata } from "next";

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
    <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-[1fr_auto] md:items-center lg:px-8">
      <div>
        <h1 className="text-3xl font-semibold text-brand-navy sm:text-4xl">
          {content.title}
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-700">
          {content.origin}
        </p>
        <p className="mt-6 max-w-3xl text-xl font-semibold leading-relaxed text-brand-blue">
          {content.promise}
        </p>
      </div>
      <div
        role="img"
        aria-label={`${content.elementTypeLabel} ${content.elementNumber}, ${content.elementSymbolLabel} ${content.elementSymbol}`}
        className="mx-auto grid size-56 grid-cols-2 grid-rows-[auto_1fr_auto] rounded-2xl border-4 border-brand-cyan bg-brand-navy p-5 text-white shadow-lg"
      >
        <span className="col-span-2 text-2xl font-semibold text-brand-cyan">
          {content.elementTypeLabel} {content.elementNumber}
        </span>
        <span className="col-span-2 self-center text-center text-7xl font-bold">
          {content.elementSymbol}
        </span>
        <span className="col-span-2 text-center text-sm font-semibold tracking-widest">
          {content.elementName}
        </span>
      </div>
    </section>
  );
}
