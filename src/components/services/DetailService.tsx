// Ce composant serveur rend les détails éditoriaux d’un service sélectionné.
// Les textes restent dans src/content/services.ts et ne passent pas dans le client.

import { Button } from "@/components/ui/Button";

type DetailServiceProps = {
  /** Identifiant unique associé au bouton qui ouvre ce panneau. */
  id: string;
  /** Titre du service, fourni par le contenu éditorial. */
  title: string;
  /** Description du service, fournie par le contenu éditorial. */
  description: string;
  /** Libellé de l’action vers la page Contact. */
  actionLabel: string;
};

/**
 * Affiche le titre, la description et le lien de contact d’un service.
 *
 * @param props.id Identifiant utilisé par aria-controls.
 * @param props.title Titre éditorial du service.
 * @param props.description Description éditoriale du service.
 * @param props.actionLabel Libellé du lien d’action.
 * @returns Une région accessible rendue côté serveur.
 */
export function DetailService({
  id,
  title,
  description,
  actionLabel,
}: DetailServiceProps): React.JSX.Element {
  return (
    <div
      id={id}
      role="region"
      aria-labelledby={`${id}-title`}
      className="service-detail"
    >
      <h2
        id={`${id}-title`}
        className="text-xl font-semibold text-brand-navy sm:text-2xl"
      >
        {title}
      </h2>
      <p className="mt-3 leading-relaxed text-slate-700">{description}</p>
      <Button href="/contact" size="compact" className="mt-5">
        {actionLabel}
      </Button>
    </div>
  );
}
