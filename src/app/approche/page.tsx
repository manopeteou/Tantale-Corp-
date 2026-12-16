// Cette route présente le texte et les étapes de l’approche fournis.
// Aucun effet animé n’est ajouté pendant la phase consacrée aux contenus.
import type { Metadata } from "next";

import { CallToAction } from "@/components/content/CallToAction";
import { approcheContent } from "@/content/approche";
import { createPageMetadata, pagesContent } from "@/content/pages";

export const metadata: Metadata = createPageMetadata(approcheContent.metadata);

/**
 * Affiche l’approche en trois étapes et l’appel à l’action de contact.
 *
 * @returns Le contenu de la page Notre approche.
 */
export default function ApprochePage(): React.JSX.Element {
  return (
    <>
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-semibold text-brand-navy sm:text-4xl">
          {approcheContent.pageTitle}
        </h1>
        <p className="mt-6 max-w-4xl text-lg leading-relaxed text-slate-700">
          {approcheContent.description}
        </p>
        <ol className="mt-10 grid gap-6 md:grid-cols-3">
          {approcheContent.steps.map((step) => (
            <li
              key={step.number}
              className="rounded-lg border border-slate-200 bg-white p-6"
            >
              <span className="text-sm font-semibold text-brand-blue">
                {step.number}
              </span>
              <h2 className="mt-2 text-xl font-semibold text-brand-navy">
                {step.title}
              </h2>
            </li>
          ))}
        </ol>
      </section>
      <CallToAction
        heading={pagesContent.home.callToAction}
        linkLabel={pagesContent.home.contactLink}
        href="/contact"
      />
    </>
  );
}
