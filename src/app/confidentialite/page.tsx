// Cette route présente les informations du traitement du formulaire de contact.
// TODO: faire valider par un juriste avant la mise en ligne.
import type { Metadata } from "next";

import { Reveal } from "@/components/ui/Reveal";
import { createPageMetadata, pagesContent } from "@/content/pages";
import { privacyContent } from "@/content/privacy";

export const metadata: Metadata = createPageMetadata(
  pagesContent.privacy.metadata,
);

/**
 * Affiche les données, finalité, base, conservation et droits communiqués.
 *
 * @returns Le contenu de la page Confidentialité.
 */
export default function ConfidentialitePage(): React.JSX.Element {
  const email = process.env.NEXT_PUBLIC_EMAIL?.trim();

  return (
    <Reveal className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <article>
        <h1 className="text-3xl font-semibold text-brand-navy sm:text-4xl">
          {pagesContent.privacy.title}
        </h1>
        <div className="mt-10 space-y-8">
          {privacyContent.sections.map((section) => (
            <section key={section.id}>
              <h2 className="text-xl font-semibold text-brand-navy">
                {section.title}
              </h2>
              <p className="mt-3 leading-relaxed text-slate-700">
                {section.description}
              </p>
              {section.id === "rights" && email ? (
                <p className="mt-3">
                  <a
                    href={`mailto:${email}`}
                    className="motion-interactive font-medium text-brand-blue underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
                  >
                    {privacyContent.contactLabel}
                  </a>
                </p>
              ) : null}
            </section>
          ))}
        </div>
      </article>
    </Reveal>
  );
}
