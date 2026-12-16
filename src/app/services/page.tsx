// Cette route présente les cinq services définis dans les contenus éditoriaux.
// Les descriptions et le lien de contact sont fournis par src/content/.
import type { Metadata } from "next";
import Link from "next/link";

import { DetailService } from "@/components/services/DetailService";
import { TuileElement } from "@/components/services/TuileElement";
import { Reveal } from "@/components/ui/Reveal";
import { createPageMetadata } from "@/content/pages";
import { servicesContent } from "@/content/services";

export const metadata: Metadata = createPageMetadata(servicesContent.metadata);

/**
 * Affiche les cinq services avec un lien explicite vers la page Contact.
 *
 * @returns Le contenu de la page Services.
 */
export default function ServicesPage(): React.JSX.Element {
  return (
    <Reveal className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <section>
        <h1 className="text-3xl font-semibold text-brand-navy sm:text-4xl">
          {servicesContent.pageTitle}
        </h1>
        <div className="mt-10">
          <TuileElement
            items={servicesContent.items.map((service) => ({
              id: service.id,
              trigger: (
                <>
                  <span className="text-sm font-semibold text-brand-blue">
                    {service.order}
                  </span>
                  <span className="self-center text-5xl font-bold text-brand-blue">
                    {service.symbol}
                  </span>
                  <span className="text-lg font-semibold">{service.title}</span>
                </>
              ),
              detail: (
                <DetailService
                  id={`service-detail-${service.id}`}
                  title={service.title}
                  description={service.description}
                  actionLabel={servicesContent.actionLabel}
                />
              ),
              staticContent: (
                <article>
                  <h2 className="text-2xl font-semibold text-brand-navy">
                    {service.title}
                  </h2>
                  <p className="mt-4 max-w-3xl leading-relaxed text-slate-700">
                    {service.description}
                  </p>
                  <Link
                    href="/contact"
                    className="motion-interactive mt-5 inline-flex min-h-11 items-center font-semibold text-brand-blue underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
                  >
                    {servicesContent.actionLabel}
                  </Link>
                </article>
              ),
            }))}
          />
        </div>
      </section>
    </Reveal>
  );
}
