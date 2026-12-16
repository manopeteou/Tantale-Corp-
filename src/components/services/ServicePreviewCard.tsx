// Cette carte donne une inclinaison légère aux aperçus de services sur ordinateur.
// Son contenu serveur reste un lien normal au clavier, sur mobile et sans JavaScript.
"use client";

import type { PointerEvent, ReactNode } from "react";
import Link from "next/link";

import { motionOffsets } from "@/lib/motion";

type ServicePreviewCardProps = {
  /** Destination du lien vers la page des services. */
  href: string;
  /** Titre et description générés côté serveur. */
  children: ReactNode;
};

/**
 * Affiche une carte de service inclinée par un pointeur de souris.
 *
 * @param props.href Destination interne de la carte.
 * @param props.children Contenu éditorial serveur de la carte.
 * @returns Un lien statique ou légèrement incliné sur ordinateur.
 */
export function ServicePreviewCard({
  href,
  children,
}: ServicePreviewCardProps): React.JSX.Element {
  const handlePointerMove = (event: PointerEvent<HTMLAnchorElement>): void => {
    if (
      event.pointerType !== "mouse" ||
      !window.matchMedia(
        "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
      ).matches
    ) {
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    const horizontal = (event.clientX - bounds.left) / bounds.width - 0.5;
    const vertical = (event.clientY - bounds.top) / bounds.height - 0.5;

    event.currentTarget.style.setProperty(
      "--tilt-x",
      `${vertical * -motionOffsets.serviceTiltDegrees}deg`,
    );
    event.currentTarget.style.setProperty(
      "--tilt-y",
      `${horizontal * motionOffsets.serviceTiltDegrees}deg`,
    );
  };

  const resetTilt = (event: PointerEvent<HTMLAnchorElement>): void => {
    event.currentTarget.style.setProperty("--tilt-x", "0deg");
    event.currentTarget.style.setProperty("--tilt-y", "0deg");
  };

  return (
    <Link
      href={href}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      className="service-preview-card glass-button glass-button--secondary glass-button--card"
    >
      {children}
    </Link>
  );
}
