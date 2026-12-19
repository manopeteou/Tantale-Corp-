// Ce composant fournit une page de secours cohérente avec l’identité du site.
// Il reste utilisable depuis les routes d’erreur serveur et leurs boundaries client.
import { Button } from "@/components/ui/Button";
import { errorContent } from "@/content/errors";

type SiteErrorProps = {
  /** État qui sélectionne le titre et le message éditorial. */
  variant: "notFound" | "runtime" | "global";
  /** Action permettant de relancer le rendu depuis une boundary d’erreur. */
  onRetry?: () => void;
};

/**
 * Affiche un état de secours avec accès à l’accueil, au contact et au retry.
 *
 * @param props.variant Type d’erreur à présenter.
 * @param props.onRetry Action optionnelle de récupération.
 * @returns Une page accessible de secours avec les liens principaux.
 */
export function SiteError({
  variant,
  onRetry,
}: SiteErrorProps): React.JSX.Element {
  const content = errorContent[variant];

  return (
    <section className="mx-auto flex min-h-[65vh] max-w-3xl flex-col items-center justify-center px-4 py-16 text-center">
      <svg
        aria-hidden="true"
        viewBox="0 0 160 42"
        className="mb-8 h-12 w-40 text-brand-cyan"
      >
        <path
          d="M2 21h38l12-12h25l12 24h24l12-12h33"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="40" cy="21" r="4" fill="currentColor" />
        <circle cx="113" cy="33" r="4" fill="currentColor" />
      </svg>
      <h1 className="text-3xl font-semibold text-brand-navy sm:text-4xl">
        {content.title}
      </h1>
      <p className="mt-4 max-w-xl leading-relaxed text-slate-700">
        {content.description}
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {onRetry ? (
          <Button type="button" onClick={onRetry}>
            {errorContent.retryAction}
          </Button>
        ) : null}
        <Button href="/">{errorContent.homeAction}</Button>
        <Button href="/contact" tone="secondary">
          {errorContent.contactAction}
        </Button>
      </div>
    </section>
  );
}
