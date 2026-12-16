// Ce composant charge le décor canvas uniquement dans le navigateur.
// Le héros et son texte serveur ne dépendent pas du chargement des circuits.
"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

import type { CircuitCanvasVariant } from "@/components/hero/CircuitCanvas";
import { motionOffsets } from "@/lib/motion";

const CircuitCanvas = dynamic(
  () => import("./CircuitCanvas").then((module) => module.CircuitCanvas),
  { ssr: false, loading: () => null },
);

type CircuitCanvasLoaderProps = {
  /** Zone de décor ; la variante footer est plus rare et plus lente. */
  variant?: CircuitCanvasVariant;
  /** Active le léger déplacement de profondeur réservé au héros. */
  parallax?: boolean;
};

/**
 * Charge le canvas à proximité de sa zone afin de retarder son coût JavaScript.
 *
 * @param props.variant Zone qui détermine la densité et le rythme du canvas.
 * @param props.parallax Active le déplacement de profondeur du héros.
 * @returns Une couche décorative différée ou rien avant son entrée à l’écran.
 */
export function CircuitCanvasLoader({
  variant = "hero",
  parallax = false,
}: CircuitCanvasLoaderProps): React.JSX.Element {
  const ref = useRef<HTMLDivElement>(null);
  const isNearViewport = useInView(ref, {
    once: true,
    margin: "160px",
    initial: variant === "hero",
  });
  const reducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const parallaxY = useTransform(
    scrollY,
    [0, motionOffsets.parallaxScroll],
    [0, motionOffsets.parallaxY],
  );
  const shouldLoad = variant === "hero" || isNearViewport;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {shouldLoad ? (
        <motion.div
          className="absolute inset-0"
          style={parallax && !reducedMotion ? { y: parallaxY } : undefined}
        >
          <CircuitCanvas variant={variant} />
        </motion.div>
      ) : null}
    </div>
  );
}
