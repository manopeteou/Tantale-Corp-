// Cette page présente l’accueil et les aperçus éditoriaux prévus par le blueprint.
// Les textes et les listes visibles proviennent exclusivement de src/content/.
import type { Metadata } from "next";
import Link from "next/link";

import { CallToAction } from "@/components/content/CallToAction";
import { CircuitCanvasLoader } from "@/components/hero/CircuitCanvasLoader";
import { Reveal } from "@/components/ui/Reveal";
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
      <section className="relative overflow-hidden bg-brand-navy px-4 py-20 text-white sm:px-6 sm:py-28 lg:px-8">
        <CircuitCanvasLoader />
        <Reveal className="relative z-10 mx-auto max-w-7xl">
          <h1 className="max-w-4xl text-4xl font-semibold leading-tight text-brand-cyan sm:text-5xl lg:text-6xl">
            {societeContent.tagline}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed sm:text-xl">
            {societeContent.description}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/services"
              className="motion-interactive inline-flex min-h-12 items-center justify-center rounded-md bg-brand-blue px-5 font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan"
            >
              {pagesContent.home.servicesLink}
            </Link>
            <Link
              href="/contact"
              className="motion-interactive inline-flex min-h-12 items-center justify-center rounded-md border border-brand-cyan px-5 font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan"
            >
              {pagesContent.home.contactLink}
            </Link>
          </div>
        </Reveal>
      </section>

      <Reveal className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <section>
          <h2 className="text-3xl font-semibold text-brand-navy">
            {pagesContent.home.servicesOverviewTitle}
          </h2>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {servicesContent.items.map((service) => (
              <li key={service.id}>
                <Link
                  href="/services"
                  className="motion-interactive block h-full rounded-lg border border-slate-200 bg-white p-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
                >
                  <h3 className="text-xl font-semibold text-brand-blue">
                    {service.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-slate-700">
                    {service.description}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </Reveal>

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
                <li
                  key={step.number}
                  className="motion-interactive rounded-lg border border-slate-200 bg-white p-6"
                >
                  <span className="text-sm font-semibold text-brand-blue">
                    {step.number}
                  </span>
                  <h3 className="mt-2 text-xl font-semibold text-brand-navy">
                    {step.title}
                  </h3>
                </li>
              ))}
            </ol>
            <Link
              href="/approche"
              className="motion-interactive mt-6 inline-flex min-h-11 items-center font-semibold text-brand-blue underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
            >
              {pagesContent.home.approachOverviewTitle}
            </Link>
          </div>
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
