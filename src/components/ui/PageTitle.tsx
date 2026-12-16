// Ce composant révèle les lignes des titres de page avec une transition courte.
// Le titre complet est rendu côté serveur et reste visible si JavaScript est absent.
"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

import { useHydrated } from "@/lib/useHydrated";
import { motionDurations, motionEasing, motionOffsets } from "@/lib/motion";

type PageTitleProps = {
  /** Fragments exacts du titre, conservés dans le contenu éditorial. */
  lines: ReactNode[];
  /** Classes typographiques du titre H1. */
  className?: string;
};

/**
 * Affiche un H1 statique ou révèle ses lignes successivement.
 *
 * @param props.lines Fragments du titre fournis par src/content/.
 * @param props.className Classes de présentation du H1.
 * @returns Un H1 sémantique et entièrement visible sans animation.
 */
export function PageTitle({
  lines,
  className,
}: PageTitleProps): React.JSX.Element {
  const isHydrated = useHydrated();
  const reducedMotion = useReducedMotion();
  const isAnimated = isHydrated && !reducedMotion;

  if (!isAnimated) {
    return (
      <h1 className={className}>
        {lines.map((line, index) => (
          <span key={index} className="block">
            {line}
          </span>
        ))}
      </h1>
    );
  }

  return (
    <motion.h1
      className={className}
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: motionOffsets.titleDelay,
          },
        },
      }}
    >
      {lines.map((line, index) => (
        <motion.span
          key={index}
          className="block"
          variants={{
            hidden: { opacity: 0, y: motionOffsets.titleY },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{
            duration: motionDurations.reveal,
            ease: motionEasing.standard,
          }}
        >
          {line}
        </motion.span>
      ))}
    </motion.h1>
  );
}
