// Cette boundary remplace le layout racine si celui-ci ne peut pas être rendu.
// Elle charge ses styles explicitement, car le shell normal est alors absent.
"use client";

import { useEffect } from "react";

import { SiteError } from "@/components/feedback/SiteError";
import { errorContent } from "@/content/errors";
import { societeContent } from "@/content/societe";
import "./globals.css";

type GlobalErrorProps = {
  /** Erreur de layout, dont seul le digest opaque est journalisé. */
  error: Error & { digest?: string };
  /** Fonction Next.js permettant une nouvelle tentative de rendu. */
  reset: () => void;
};

/**
 * Remplace le document racine par une interface de récupération stylée.
 *
 * @param props.error Erreur interne sans message exposé au visiteur.
 * @param props.reset Fonction de reprise fournie par Next.js.
 * @returns Un document HTML minimal avec les actions d’erreur globales.
 */
export default function GlobalError({
  error,
  reset,
}: GlobalErrorProps): React.JSX.Element {
  useEffect(() => {
    console.error(`[global-error] digest=${error.digest ?? "unavailable"}`);
  }, [error.digest]);

  return (
    <html lang="fr">
      <head>
        <title>{`${errorContent.global.title} | ${societeContent.name}`}</title>
      </head>
      <body>
        <main>
          <SiteError variant="global" onRetry={reset} />
        </main>
      </body>
    </html>
  );
}
