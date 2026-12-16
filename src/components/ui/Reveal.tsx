// Ce composant anime discrètement les blocs éditoriaux des pages du blueprint.
// Le rendu initial reste visible afin que le contenu demeure utilisable sans JavaScript.
"use client";

import { useRef, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

import { useHydrated } from "@/lib/useHydrated";
import { motionDurations, motionEasing, motionOffsets } from "@/lib/motion";

type RevealProps = {
  /** Contenu serveur à révéler lorsqu’il entre dans la zone visible. */
  children: ReactNode;
  /** Classes appliquées au conteneur sémantiquement neutre. */
  className?: string;
  /** Délai facultatif en secondes avant le début du fondu. */
  delay?: number;
};

/**
 * Révèle une fois un bloc au défilement, sans masquer le HTML rendu côté serveur.
 *
 * @param props.children Contenu éditorial rendu par le serveur.
 * @param props.className Classes du conteneur extérieur.
 * @param props.delay Délai facultatif du fondu.
 * @returns Le bloc éditorial visible sans JavaScript et révélé à l’écran avec Motion.
 */
export function Reveal({
  children,
  className,
  delay = 0,
}: RevealProps): React.JSX.Element {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });
  const reducedMotion = useReducedMotion();
  const isEnhanced = useHydrated();

  const isVisible = !isEnhanced || reducedMotion || isInView;

  return (
    <div ref={ref} className={className}>
      {isEnhanced && !reducedMotion ? (
        <motion.div
          initial={{ opacity: 0, y: motionOffsets.revealY }}
          animate={
            isVisible
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: motionOffsets.revealY }
          }
          transition={{
            duration: motionDurations.reveal,
            delay,
            ease: motionEasing.standard,
          }}
        >
          {children}
        </motion.div>
      ) : (
        children
      )}
    </div>
  );
}
