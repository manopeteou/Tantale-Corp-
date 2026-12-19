// Cette boundary présente un état de secours pour les erreurs de route inattendues.
// Seul le digest opaque est journalisé afin d’éviter la fuite de données saisies.
"use client";

import { useEffect } from "react";

import { SiteError } from "@/components/feedback/SiteError";

type RouteErrorProps = {
  /** Erreur fournie par Next.js, dont le message n’est jamais exposé ni journalisé. */
  error: Error & { digest?: string };
  /** Réinitialise la boundary et relance le rendu de la route. */
  reset: () => void;
};

/**
 * Affiche les actions de récupération d’une erreur de segment.
 *
 * @param props.error Erreur interne identifiée uniquement par son digest.
 * @param props.reset Fonction Next.js qui retente le rendu.
 * @returns Une interface française de récupération avec un bouton de retry.
 */
export default function Error({
  error,
  reset,
}: RouteErrorProps): React.JSX.Element {
  useEffect(() => {
    console.error(`[route-error] digest=${error.digest ?? "unavailable"}`);
  }, [error.digest]);

  return <SiteError variant="runtime" onRetry={reset} />;
}
