// Ce composant fournit les liens et boutons d’action en variante Liquid Glass.
// Les styles ont un fond de repli opaque lorsque les filtres de verre sont absents.

import type {
  AriaAttributes,
  ButtonHTMLAttributes,
  MouseEventHandler,
  ReactNode,
} from "react";
import Link from "next/link";

type ButtonTone = "primary" | "secondary" | "dark";
type ButtonSize = "default" | "compact" | "icon" | "card";

type ButtonSharedProps = {
  /** Contenu serveur visible du bouton ou du lien. */
  children: ReactNode;
  /** Teinte adaptée au fond sur lequel le contrôle est placé. */
  tone?: ButtonTone;
  /** Gabarit du contrôle, conservé sans changement de mise en page au survol. */
  size?: ButtonSize;
  /** Classes complémentaires destinées au contexte d’utilisation. */
  className?: string;
  /** Libellé de remplacement pour les contrôles ne contenant qu’une icône. */
  "aria-label"?: string;
  /** Identifiant du panneau contrôlé par ce bouton. */
  "aria-controls"?: string;
  /** État développé associé à un bouton de divulgation. */
  "aria-expanded"?: boolean;
};

type ButtonLinkProps = ButtonSharedProps & {
  /** Destination du lien d’action. */
  href: string;
  /** Cible de navigation facultative pour un lien externe. */
  target?: string;
  /** Politique de sécurité associée à une cible de navigation externe. */
  rel?: string;
  /** Contrôle du préchargement Next.js pour les destinations internes. */
  prefetch?: boolean;
  /** Callback facultatif appelé lors de l’activation du lien. */
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  /** Page active annoncée par les technologies d’assistance. */
  "aria-current"?: AriaAttributes["aria-current"];
};

type ButtonNativeProps = ButtonSharedProps & {
  /** Les boutons natifs ne naviguent pas vers une destination. */
  href?: never;
  /** Type HTML du bouton natif. */
  type?: ButtonHTMLAttributes<HTMLButtonElement>["type"];
  /** Désactive un bouton natif pendant une opération. */
  disabled?: boolean;
  /** Callback facultatif appelé lors de l’activation du bouton. */
  onClick?: MouseEventHandler<HTMLButtonElement>;
  /** État pressé annoncé pour un bouton bascule. */
  "aria-pressed"?: boolean;
};

/**
 * Propriétés du bouton Liquid Glass, rendu comme lien ou bouton natif.
 */
export type ButtonProps = ButtonLinkProps | ButtonNativeProps;

/**
 * Construit les classes communes et le bon élément interactif.
 *
 * @param props Libellés serveur, destination et attributs accessibles.
 * @returns Un lien Next.js ou un bouton HTML au style Liquid Glass.
 */
export function Button({
  children,
  tone = "primary",
  size = "default",
  className,
  ...props
}: ButtonProps): React.JSX.Element {
  const classes = [
    "glass-button",
    `glass-button--${tone}`,
    `glass-button--${size}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (typeof props.href === "string") {
    const {
      href,
      target,
      rel,
      prefetch,
      onClick,
      "aria-label": ariaLabel,
      "aria-controls": ariaControls,
      "aria-expanded": ariaExpanded,
      "aria-current": ariaCurrent,
    } = props;

    return (
      <Link
        href={href}
        target={target}
        rel={rel}
        prefetch={prefetch}
        onClick={onClick}
        aria-label={ariaLabel}
        aria-controls={ariaControls}
        aria-expanded={ariaExpanded}
        aria-current={ariaCurrent}
        className={classes}
      >
        {children}
      </Link>
    );
  }

  const {
    type = "button",
    disabled,
    onClick,
    "aria-label": ariaLabel,
    "aria-controls": ariaControls,
    "aria-expanded": ariaExpanded,
    "aria-pressed": ariaPressed,
  } = props;

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel}
      aria-controls={ariaControls}
      aria-expanded={ariaExpanded}
      aria-pressed={ariaPressed}
      className={classes}
    >
      {children}
    </button>
  );
}
