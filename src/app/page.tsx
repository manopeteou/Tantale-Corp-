// Cette page présente l’accueil et les aperçus éditoriaux prévus par le blueprint.
// Les textes et les listes visibles proviennent exclusivement de src/content/.
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { CallToAction } from "@/components/content/CallToAction";
import { OrganizationStructuredData } from "@/components/seo/OrganizationStructuredData";
import { CircuitCanvasLoader } from "@/components/hero/CircuitCanvasLoader";
import { MagneticAction } from "@/components/ui/MagneticAction";
import { PageTitle } from "@/components/ui/PageTitle";
import { PointerHalo } from "@/components/ui/PointerHalo";
import { CircuitSeparator } from "@/components/ui/CircuitSeparator";
import { Reveal } from "@/components/ui/Reveal";
import { ServicePreviewCard } from "@/components/services/ServicePreviewCard";
import { approcheContent } from "@/content/approche";
import { createPageMetadata, pagesContent } from "@/content/pages";
import { servicesContent } from "@/content/services";
import { societeContent } from "@/content/societe";

export const metadata: Metadata = createPageMetadata(
  pagesContent.home.metadata,
);

/**
 * Affiche l’accroche, la présentation, les aperçus et l’appel à l’action.
 *
 * @returns Le contenu d’accueil rendu côté serveur.
 */
export default function HomePage(): React.JSX.Element {
  return (
    <>
      <OrganizationStructuredData />
      <section className="relative isolate overflow-hidden bg-brand-navy px-4 py-20 text-white sm:px-6 sm:py-28 lg:px-8">
        <CircuitCanvasLoader variant="hero" parallax />
        <PointerHalo />
        <Reveal className="relative z-10 mx-auto max-w-7xl">
          <PageTitle
            lines={societeContent.taglineLines}
            className="max-w-4xl text-4xl font-semibold leading-tight text-brand-cyan sm:text-5xl lg:text-6xl"
          />
          <p className="mt-6 max-w-2xl text-lg leading-relaxed sm:text-xl">
            {societeContent.description}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <MagneticAction href="/services">
              {pagesContent.home.servicesLink}
            </MagneticAction>
            <MagneticAction href="/contact" tone="dark">
              {pagesContent.home.contactLink}
            </MagneticAction>
          </div>
        </Reveal>
      </section>

      <CircuitSeparator />

      <Reveal className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <section>
          <h2 className="text-3xl font-semibold text-brand-navy">
            {pagesContent.home.servicesOverviewTitle}
          </h2>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {servicesContent.items.map((service) => (
              <li key={service.id}>
                <ServicePreviewCard href="/services">
                  <h3 className="text-xl font-semibold text-brand-blue">
                    {service.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-slate-700">
                    {service.description}
                  </p>
                </ServicePreviewCard>
              </li>
            ))}
          </ul>
        </section>
      </Reveal>

      <CircuitSeparator />

      <Reveal className="bg-slate-50 px-4 py-16 sm:px-6 lg:px-8">
        <section>
          <div className="mx-auto max-w-7xl">
            <h2 className="text-3xl font-semibold text-brand-navy">
              {pagesContent.home.approachOverviewTitle}
            </h2>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-700">
              {approcheContent.description}
            </p>
            <ol className="mt-8 grid gap-5 md:grid-cols-3">
              {approcheContent.steps.map((step) => (
                <li key={step.number} className="relative">
                  <Link
                    href={`/approche#${step.id}`}
                    aria-label={step.ariaLabel}
                    className="approche-overview-card motion-interactive group flex min-h-32 h-full flex-col items-start rounded-lg border border-slate-200 bg-white p-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
                  >
                    <span className="font-mono text-sm font-medium text-brand-blue">
                      {step.number}
                    </span>
                    {" "}
                    <h3 className="mt-2 text-xl font-semibold text-brand-navy">
                      {step.overviewTitle ?? step.title}
                    </h3>
                    <ArrowRight
                      aria-hidden="true"
                      className="approche-card-arrow mt-auto size-5 self-end text-brand-blue"
                    />
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </Reveal>

      <CircuitSeparator />

      <CallToAction
        heading={pagesContent.home.callToAction}
        linkLabel={pagesContent.home.contactLink}
        href="/contact"
      />
    </>
  );
}
