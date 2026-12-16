// Ce composant sépare les sections par un tracé SVG décoratif.
// Le tracé est complet au rendu serveur et ne bloque jamais la lecture du contenu.
"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

import { useHydrated } from "@/lib/useHydrated";
import { motionDurations, motionEasing } from "@/lib/motion";

/**
 * Dessine une courte trace de circuit à l’entrée dans la zone visible.
 *
 * @returns Un séparateur statique ou animé, masqué aux lecteurs d’écran.
 */
export function CircuitSeparator(): React.JSX.Element {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.7 });
  const isHydrated = useHydrated();
  const reducedMotion = useReducedMotion();
  const isAnimated = isHydrated && !reducedMotion;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="circuit-separator mx-auto h-8 max-w-7xl px-4 sm:px-6 lg:px-8"
    >
      <svg viewBox="0 0 1000 32" preserveAspectRatio="none">
        <motion.path
          d="M0 16H420L444 4H556L580 16H1000"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          initial={isAnimated ? { pathLength: 0 } : false}
          animate={{ pathLength: isAnimated && !isInView ? 0 : 1 }}
          transition={{
            duration: motionDurations.pathDraw,
            ease: motionEasing.layout,
          }}
        />
        <circle cx="444" cy="4" r="3" fill="currentColor" />
        <circle cx="556" cy="4" r="3" fill="currentColor" />
      </svg>
    </div>
  );
}
