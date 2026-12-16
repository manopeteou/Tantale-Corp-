// Cette route expose la structure des mentions légales sans inventer les champs absents.
// Les champs vides restent masqués jusqu’à leur renseignement avant la mise en ligne.
import type { Metadata } from "next";

import { Reveal } from "@/components/ui/Reveal";
import { PageTitle } from "@/components/ui/PageTitle";
import { createPageMetadata, pagesContent } from "@/content/pages";
import { legalContent } from "@/content/legal";

export const metadata: Metadata = createPageMetadata(
  pagesContent.legal.metadata,
);

/**
 * Affiche les rubriques légales et uniquement les valeurs disponibles.
 *
 * @returns Le contenu de la page Mentions légales.
 */
export default function MentionsLegalesPage(): React.JSX.Element {
  return (
    <Reveal className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <article>
        <PageTitle
          lines={[pagesContent.legal.title]}
          className="text-3xl font-semibold text-brand-navy sm:text-4xl"
        />
        <div className="mt-10 space-y-8">
          {legalContent.sections.map((section) => (
            <section key={section.id}>
              <h2 className="text-xl font-semibold text-brand-navy">
                {section.title}
              </h2>
              {section.fields.some((field) => field.value) ? (
                <dl className="mt-3 space-y-2">
                  {section.fields.map((field) =>
                    field.value ? (
                      <div
                        key={`${section.id}-${field.label}`}
                        className="grid gap-1 sm:grid-cols-[minmax(12rem,auto)_1fr]"
                      >
                        {field.label ? (
                          <dt className="font-medium text-brand-navy">
                            {field.label}
                          </dt>
                        ) : null}
                        <dd className="text-slate-700">{field.value}</dd>
                      </div>
                    ) : null,
                  )}
                </dl>
              ) : null}
            </section>
          ))}
        </div>
      </article>
    </Reveal>
  );
}
