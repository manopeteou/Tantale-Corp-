// Cette route présente les cinq services définis dans les contenus éditoriaux.
// Les descriptions et le lien de contact sont fournis par src/content/.
import type { Metadata } from "next";
import Link from "next/link";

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
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-semibold text-brand-navy sm:text-4xl">
        {servicesContent.pageTitle}
      </h1>
      <ul className="mt-10 grid gap-6">
        {servicesContent.items.map((service) => (
          <li
            key={service.id}
            className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8"
          >
            <h2 className="text-2xl font-semibold text-brand-navy">
              {service.title}
            </h2>
            <p className="mt-4 max-w-3xl leading-relaxed text-slate-700">
              {service.description}
            </p>
            <Link
              href="/contact"
              className="mt-5 inline-flex min-h-11 items-center font-semibold text-brand-blue underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
            >
              {servicesContent.actionLabel}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
