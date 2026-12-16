// Cette route présente les cinq services définis dans les contenus éditoriaux.
// Les descriptions et le lien de contact sont fournis par src/content/.
import type { Metadata } from "next";

import { DetailService } from "@/components/services/DetailService";
import { TuileElement } from "@/components/services/TuileElement";
import { Button } from "@/components/ui/Button";
import { CircuitSeparator } from "@/components/ui/CircuitSeparator";
import { PageTitle } from "@/components/ui/PageTitle";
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
        <PageTitle
          lines={[servicesContent.pageTitle]}
          className="text-3xl font-semibold text-brand-navy sm:text-4xl"
        />
        <div className="mt-10">
          <TuileElement
            items={servicesContent.items.map((service) => ({
              id: service.id,
              trigger: (
                <>
                  <span className="font-mono text-sm font-medium text-brand-blue">
                    {service.order}
                  </span>
                  <span className="self-center font-mono text-5xl font-bold text-brand-blue">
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
                <article className="service-static-card">
                  <h2 className="text-2xl font-semibold text-brand-navy">
                    {service.title}
                  </h2>
                  <p className="mt-4 max-w-3xl leading-relaxed text-slate-700">
                    {service.description}
                  </p>
                  <Button href="/contact" size="compact" className="mt-5">
                    {servicesContent.actionLabel}
                  </Button>
                </article>
              ),
            }))}
          />
        </div>
      </section>
      <CircuitSeparator />
    </Reveal>
  );
}
