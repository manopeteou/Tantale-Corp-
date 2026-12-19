// Ce composant rassemble la navigation secondaire et les coordonnées disponibles.
// Les contacts absents sont masqués plutôt que remplacés par des valeurs supposées.

import Image from "next/image";
import Link from "next/link";

import { CircuitCanvasLoader } from "@/components/hero/CircuitCanvasLoader";
import { PointerHalo } from "@/components/ui/PointerHalo";
import { societeContent } from "@/content/societe";

/**
 * Affiche le pied de page avec les liens et coordonnées configurés.
 *
 * @returns Le pied de page commun aux pages du site.
 */
export function Footer(): React.JSX.Element {
  const phone = process.env.NEXT_PUBLIC_PHONE?.trim();
  const email = process.env.NEXT_PUBLIC_EMAIL?.trim();
  const address = process.env.NEXT_PUBLIC_ADDRESS?.trim();

  return (
    <footer className="bg-brand-navy text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-3 lg:px-8">
        <Link
          href="/"
          aria-label={societeContent.headerLogoAlt}
          className="inline-flex w-fit rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan"
        >
          <Image
            src="/logos/02_horizontal_fond_sombre.svg"
            alt={societeContent.footerLogoAlt}
            width={215}
            height={70}
            style={{ width: "auto", height: "70px" }}
          />
        </Link>

        <nav aria-label={societeContent.footerNavigationLabel}>
          <ul className="flex flex-col items-start gap-3">
            {societeContent.navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="rounded-sm text-white underline-offset-4 hover:text-brand-cyan hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            {societeContent.legalNavigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="rounded-sm text-brand-cyan underline-offset-4 hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {phone || email || address ? (
          <div className="footer-contact-zone relative isolate overflow-hidden rounded-xl bg-gradient-to-br from-brand-navy via-brand-navy to-brand-blue p-5">
            <CircuitCanvasLoader variant="footer" />
            <PointerHalo />
            <address
              aria-label={societeContent.contactRegionLabel}
              className="relative z-10 flex flex-col gap-3 not-italic"
            >
              {phone ? (
                <p>
                  <span>{societeContent.phoneLabel}: </span>
                  <a
                    href={`tel:${phone.replace(/\s/g, "")}`}
                    className="font-mono text-brand-cyan underline-offset-4 hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan"
                  >
                    {phone}
                  </a>
                </p>
              ) : null}
              {email ? (
                <p>
                  <span>{societeContent.emailLabel}: </span>
                  <a
                    href={`mailto:${email}`}
                    className="text-brand-cyan underline-offset-4 hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan"
                  >
                    {email}
                  </a>
                </p>
              ) : null}
              {address ? (
                <p>
                  <span>{societeContent.addressLabel}: </span>
                  <span>{address}</span>
                </p>
              ) : null}
            </address>
          </div>
        ) : null}
      </div>
      <div className="border-t border-white/20">
        <p className="mx-auto max-w-7xl px-4 py-4 text-sm text-white sm:px-6 lg:px-8">
          {societeContent.copyrightSymbol} {new Date().getFullYear()}{" "}
          {societeContent.name}
        </p>
      </div>
    </footer>
  );
}
