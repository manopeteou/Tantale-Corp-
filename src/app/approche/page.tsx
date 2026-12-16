// Cette route présente le texte et les étapes de l’approche fournis.
// Aucun effet animé n’est ajouté pendant la phase consacrée aux contenus.
import type { Metadata } from "next";

import { Parcours } from "@/components/approche/Parcours";
import { CallToAction } from "@/components/content/CallToAction";
import { Reveal } from "@/components/ui/Reveal";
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
      <Reveal className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <section>
          <h1 className="text-3xl font-semibold text-brand-navy sm:text-4xl">
            {approcheContent.pageTitle}
          </h1>
          <p className="mt-6 max-w-4xl text-lg leading-relaxed text-slate-700">
            {approcheContent.description}
          </p>
          <Parcours
            steps={approcheContent.steps.map((step) => ({
              id: step.number,
              content: (
                <>
                  <span className="text-sm font-semibold text-brand-blue">
                    {step.number}
                  </span>
                  <h2 className="mt-2 text-xl font-semibold text-brand-navy">
                    {step.title}
                  </h2>
                </>
              ),
            }))}
          />
        </section>
      </Reveal>
      <CallToAction
        heading={pagesContent.home.callToAction}
        linkLabel={pagesContent.home.contactLink}
        href="/contact"
      />
    </>
  );
}
