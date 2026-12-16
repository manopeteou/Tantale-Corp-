// Ce halo suit doucement le pointeur sur les surfaces sombres.
// Il est absent sur écran tactile et avec une préférence de mouvement réduit.
"use client";

import { useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";

import { useHydrated } from "@/lib/useHydrated";
import { motionSprings } from "@/lib/motion";

/**
 * Affiche un halo cyan décoratif uniquement sous un pointeur fin.
 *
 * @returns Une couche visuelle sans texte, désactivée sur tactile ou en mode réduit.
 */
export function PointerHalo(): React.JSX.Element | null {
  const ref = useRef<HTMLDivElement>(null);
  const isHydrated = useHydrated();
  const reducedMotion = useReducedMotion();
  const x = useSpring(0, motionSprings.halo);
  const y = useSpring(0, motionSprings.halo);
  const opacity = useMotionValue(0);

  useEffect(() => {
    const element = ref.current;

    if (
      !element ||
      !isHydrated ||
      reducedMotion ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      return;
    }

    const updatePointer = (event: PointerEvent): void => {
      const bounds = element.getBoundingClientRect();
      const inside =
        event.clientX >= bounds.left &&
        event.clientX <= bounds.right &&
        event.clientY >= bounds.top &&
        event.clientY <= bounds.bottom;

      if (!inside) {
        opacity.set(0);
        return;
      }

      x.set(event.clientX - bounds.left - 160);
      y.set(event.clientY - bounds.top - 160);
      opacity.set(0.42);
    };

    window.addEventListener("pointermove", updatePointer, { passive: true });

    return () => {
      window.removeEventListener("pointermove", updatePointer);
    };
  }, [isHydrated, opacity, reducedMotion, x, y]);

  if (!isHydrated || reducedMotion) {
    return null;
  }

  return (
    <div ref={ref} aria-hidden="true" className="pointer-halo-region">
      <motion.div className="pointer-halo" style={{ x, y, opacity }} />
    </div>
  );
}
