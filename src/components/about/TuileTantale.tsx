// Ce composant dessine la tuile de tantale sur la page À propos.
// L’enveloppe et le symbole restent statiques si le mouvement est réduit ou JavaScript absent.
"use client";

import { useRef, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

import { useHydrated } from "@/lib/useHydrated";
import { motionDurations, motionEasing, motionOffsets } from "@/lib/motion";

type TuileTantaleProps = {
  /** Identifiant stable utilisé pour nommer l’illustration accessible. */
  id: string;
  /** Libellé accessible composé de textes issus des contenus éditoriaux. */
  ariaLabel: string;
  /** Numéro atomique rendu côté serveur. */
  number: ReactNode;
  /** Symbole chimique rendu côté serveur et animé à l’entrée. */
  symbol: ReactNode;
  /** Nom de l’élément rendu côté serveur. */
  name: ReactNode;
};

/**
 * Affiche la tuile HTML/CSS « 73 Ta » et dessine son contour avant son symbole.
 *
 * @param props.id Identifiant de l’illustration.
 * @param props.ariaLabel Texte alternatif de l’illustration.
 * @param props.number Numéro atomique éditorial.
 * @param props.symbol Symbole éditorial à révéler.
 * @param props.name Nom éditorial de l’élément.
 * @returns Une tuile décorative accessible, statique avec réduction du mouvement.
 */
export function TuileTantale({
  id,
  ariaLabel,
  number,
  symbol,
  name,
}: TuileTantaleProps): React.JSX.Element {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });
  const reducedMotion = useReducedMotion();
  const isEnhanced = useHydrated();

  const isAnimated = isEnhanced && !reducedMotion;

  return (
    <div
      ref={ref}
      id={id}
      role="img"
      aria-label={ariaLabel}
      className={`motion-interactive relative mx-auto grid size-56 grid-cols-2 grid-rows-[auto_1fr_auto] rounded-2xl border-4 bg-brand-navy p-5 text-white shadow-lg ${
        isAnimated ? "border-transparent" : "border-brand-cyan"
      }`}
    >
      {isAnimated ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 224 224"
          className="pointer-events-none absolute inset-0 size-full"
        >
          <motion.rect
            x="2"
            y="2"
            width="220"
            height="220"
            rx="24"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="4"
            initial={{ pathLength: 0 }}
            animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
            transition={{
              duration: motionDurations.pathDraw,
              ease: motionEasing.layout,
            }}
          />
        </svg>
      ) : null}
      <span className="col-span-2 font-mono text-2xl font-semibold text-brand-cyan">
        {number}
      </span>
      {isAnimated ? (
        <motion.span
          className="col-span-2 self-center text-center font-mono text-7xl font-bold"
          initial={{ opacity: 0, y: motionOffsets.titleY }}
          animate={
            isInView
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: motionOffsets.titleY }
          }
          transition={{
            duration: motionDurations.reveal,
            delay: motionDurations.pathDraw,
            ease: motionEasing.standard,
          }}
        >
          {symbol}
        </motion.span>
      ) : (
        <span className="col-span-2 self-center text-center font-mono text-7xl font-bold">
          {symbol}
        </span>
      )}
      <span className="col-span-2 text-center text-sm font-semibold tracking-widest">
        {name}
      </span>
    </div>
  );
}
