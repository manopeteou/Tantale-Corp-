// Ce composant ajoute un léger suivi du pointeur aux actions principales.
// Il ne réagit qu’à une souris et laisse le rendu initial entièrement statique.
"use client";

import type { PointerEvent, ReactNode } from "react";
import { useRef } from "react";

import { Button, type ButtonProps } from "@/components/ui/Button";
import { motionOffsets } from "@/lib/motion";

type MagneticActionProps = {
  /** Destination de l’action principale. */
  href: string;
  /** Contenu éditorial rendu par le serveur. */
  children: ReactNode;
  /** Teinte du contrôle sur son fond. */
  tone?: Extract<ButtonProps, { href: string }>["tone"];
  /** Classes complémentaires appliquées au bouton interne. */
  className?: string;
};

/**
 * Rend un lien Liquid Glass qui suit faiblement un pointeur de souris.
 *
 * @param props.href Destination interne de l’action.
 * @param props.children Libellé serveur du lien.
 * @param props.tone Teinte du bouton.
 * @param props.className Classes complémentaires du bouton.
 * @returns Une action magnétique activée uniquement sur ordinateur.
 */
export function MagneticAction({
  href,
  children,
  tone = "primary",
  className,
}: MagneticActionProps): React.JSX.Element {
  const wrapperRef = useRef<HTMLSpanElement>(null);

  const handlePointerMove = (event: PointerEvent<HTMLSpanElement>): void => {
    if (
      event.pointerType !== "mouse" ||
      !window.matchMedia(
        "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
      ).matches
    ) {
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    const offsetX =
      ((event.clientX - bounds.left) / bounds.width - 0.5) *
      motionOffsets.magnetic *
      2;
    const offsetY =
      ((event.clientY - bounds.top) / bounds.height - 0.5) *
      motionOffsets.magnetic *
      2;
    event.currentTarget.style.setProperty("--magnetic-x", `${offsetX}px`);
    event.currentTarget.style.setProperty("--magnetic-y", `${offsetY}px`);
  };

  const resetPointer = (): void => {
    const wrapper = wrapperRef.current;
    wrapper?.style.setProperty("--magnetic-x", "0px");
    wrapper?.style.setProperty("--magnetic-y", "0px");
  };

  return (
    <span
      ref={wrapperRef}
      className="magnetic-action"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      <Button href={href} tone={tone} className={className}>
        {children}
      </Button>
    </span>
  );
}
