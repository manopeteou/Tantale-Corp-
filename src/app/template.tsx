// Ce template anime l’entrée des routes App Router sans transition de sortie.
// Le contenu reste visible au rendu serveur et si JavaScript ne s’exécute pas.
"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

import { useHydrated } from "@/lib/useHydrated";
import { motionDurations, motionEasing, motionOffsets } from "@/lib/motion";

type TemplateProps = {
  /** Contenu de la route courante transmis par l’App Router. */
  children: ReactNode;
};

/**
 * Anime uniquement l’arrivée d’une page lors du remplacement du template.
 *
 * @param props.children Contenu serveur de la route courante.
 * @returns Le contenu statique ou son enveloppe d’entrée Motion.
 */
export default function Template({
  children,
}: TemplateProps): React.JSX.Element {
  const isEnhanced = useHydrated();
  const reducedMotion = useReducedMotion();

  if (!isEnhanced || reducedMotion) {
    return <>{children}</>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: motionOffsets.titleY }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: motionDurations.pageEnter,
        ease: motionEasing.standard,
      }}
    >
      {children}
    </motion.div>
  );
}
