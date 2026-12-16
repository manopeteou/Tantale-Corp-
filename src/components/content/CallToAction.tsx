// Ce composant affiche un appel à l’action réutilisé dans les pages éditoriales.
// Les textes et la destination sont transmis depuis les contenus français.

import Link from "next/link";

import { Reveal } from "@/components/ui/Reveal";
type CallToActionProps = {
  /** Texte à afficher comme titre du bandeau. */
  heading: string;
  /** Libellé explicite du lien vers l’action souhaitée. */
  linkLabel: string;
  /** Route interne destinée au lien d’action. */
  href: string;
};

/**
 * Affiche un bandeau de contact avec un lien interne explicite.
 *
 * @param props.heading Texte du bandeau.
 * @param props.linkLabel Libellé visible du lien.
 * @param props.href Destination interne du lien.
 * @returns Le bandeau d’appel à l’action.
 */
export function CallToAction({
  heading,
  linkLabel,
  href,
}: CallToActionProps): React.JSX.Element {
  return (
    <Reveal className="bg-brand-navy px-4 py-12 text-white sm:px-6 lg:px-8">
      <section>
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="max-w-3xl text-2xl font-semibold leading-snug sm:text-3xl">
            {heading}
          </h2>
          <Link
            href={href}
            className="motion-interactive inline-flex min-h-12 shrink-0 items-center justify-center rounded-md bg-brand-blue px-5 font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan"
          >
            {linkLabel}
          </Link>
        </div>
      </section>
    </Reveal>
  );
}
