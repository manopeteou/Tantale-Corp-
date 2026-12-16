// Ce canvas dessine les circuits décoratifs du héros de la page d’accueil.
// Sa résolution et son activité sont limitées pour préserver les appareils mobiles.
"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { motionDurations } from "@/lib/motion";

type CircuitPoint = {
  x: number;
  y: number;
};

type CircuitSegment = {
  from: CircuitPoint;
  to: CircuitPoint;
  length: number;
  start: number;
};

type CircuitTrace = {
  points: CircuitPoint[];
  segments: CircuitSegment[];
  totalLength: number;
  phase: number;
  period: number;
};

/**
 * Variante de densité et de vitesse du décor de circuits.
 */
export type CircuitCanvasVariant = "hero" | "footer";

/**
 * Construit un nombre réduit de traces à angles droits selon la largeur d’écran.
 *
 * @param width Largeur CSS disponible pour le canvas.
 * @param height Hauteur CSS disponible pour le canvas.
 * @param variant Densité et vitesse adaptées à la zone d’affichage.
 * @returns Traces, nœuds et longueurs précalculées pour le dessin.
 */
function createCircuitTraces(
  width: number,
  height: number,
  variant: CircuitCanvasVariant,
): CircuitTrace[] {
  const count =
    variant === "footer" ? (width < 640 ? 3 : 5) : width < 640 ? 5 : 10;

  return Array.from({ length: count }, (_, index) => {
    const baseY = (height * (index + 1)) / (count + 1);
    const bend = Math.min(42, Math.max(14, height * 0.12));
    const alternateY = Math.min(
      height - 8,
      Math.max(8, baseY + (index % 2 === 0 ? bend : -bend)),
    );
    const firstX = width * (0.12 + (index % 3) * 0.025);
    const secondX = width * (0.4 + (index % 2) * 0.06);
    const thirdX = width * (0.73 + (index % 3) * 0.025);
    const points = [
      { x: 0, y: baseY },
      { x: firstX, y: baseY },
      { x: firstX, y: alternateY },
      { x: secondX, y: alternateY },
      { x: secondX, y: baseY },
      { x: thirdX, y: baseY },
      { x: thirdX, y: alternateY },
      { x: width, y: alternateY },
    ];
    let totalLength = 0;
    const segments = points.slice(1).map((to, segmentIndex) => {
      const from = points[segmentIndex];
      const length = Math.hypot(to.x - from.x, to.y - from.y);
      const segment = { from, to, length, start: totalLength };
      totalLength += length;
      return segment;
    });

    return {
      points,
      segments,
      totalLength,
      phase: index / count,
      period:
        variant === "footer"
          ? motionDurations.footerCircuitPeriod +
            (index % 4) * motionDurations.footerCircuitStagger
          : motionDurations.heroCircuitPeriod +
            (index % 4) * motionDurations.heroCircuitStagger,
    };
  });
}

/**
 * Repère la position d’une impulsion sur une trace à partir de sa progression.
 *
 * @param trace Trace et segments précalculés.
 * @param progress Progression cyclique comprise entre zéro et un.
 * @returns Coordonnées CSS de l’impulsion lumineuse.
 */
function pointOnTrace(trace: CircuitTrace, progress: number): CircuitPoint {
  const distance = trace.totalLength * progress;
  const segment =
    trace.segments.find(
      (candidate) => distance <= candidate.start + candidate.length,
    ) ?? trace.segments[trace.segments.length - 1];
  const segmentProgress =
    (distance - segment.start) / Math.max(segment.length, 1);

  return {
    x: segment.from.x + (segment.to.x - segment.from.x) * segmentProgress,
    y: segment.from.y + (segment.to.y - segment.from.y) * segmentProgress,
  };
}

/**
 * Dessine des traces et impulsions lumineuses adaptatives dans le héros.
 *
 * @param props.variant Variante de densité, sans modifier le rendu héros par défaut.
 * @returns Un canvas décoratif, en pause hors écran ou onglet masqué.
 */
export function CircuitCanvas({
  variant = "hero",
}: {
  /** Zone qui détermine la densité, la vitesse et la réactivité du canvas. */
  variant?: CircuitCanvasVariant;
} = {}): React.JSX.Element {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");

    if (!canvas || !context) {
      return;
    }

    let traces: CircuitTrace[] = [];
    let width = 0;
    let height = 0;
    let isInView = false;
    let animationFrame = 0;
    let pointer: CircuitPoint | null = null;
    const canTrackPointer =
      variant === "hero" && window.matchMedia("(pointer: fine)").matches;
    const opacity = variant === "footer" ? 0.34 : 1;
    const shouldAnimate = (): boolean =>
      reducedMotion !== true && isInView && !document.hidden;

    const draw = (timestamp: number): void => {
      context.clearRect(0, 0, width, height);
      context.lineWidth = 1;
      context.strokeStyle = `rgba(56, 189, 248, ${0.2 * opacity})`;

      for (const trace of traces) {
        context.beginPath();
        context.moveTo(trace.points[0].x, trace.points[0].y);
        for (const point of trace.points.slice(1)) {
          context.lineTo(point.x, point.y);
        }
        context.stroke();

        for (const point of trace.points.slice(1, -1)) {
          context.beginPath();
          context.arc(point.x, point.y, 2.1, 0, Math.PI * 2);
          context.fillStyle = `rgba(56, 189, 248, ${0.55 * opacity})`;
          context.fill();
        }

        if (reducedMotion === true) {
          continue;
        }

        const progress = (timestamp / trace.period + trace.phase) % 1;
        const pulse = pointOnTrace(trace, progress);
        const proximity =
          pointer === null
            ? 0
            : Math.max(
                0,
                1 - Math.hypot(pointer.x - pulse.x, pointer.y - pulse.y) / 150,
              );

        context.beginPath();
        context.arc(
          pulse.x,
          pulse.y,
          (3 + proximity) * (variant === "footer" ? 0.8 : 1),
          0,
          Math.PI * 2,
        );
        context.fillStyle = "#38BDF8";
        context.globalAlpha = (0.72 + proximity * 0.28) * opacity;
        context.shadowColor = "#38BDF8";
        context.shadowBlur = 12 + proximity * 10;
        context.fill();
        context.globalAlpha = 1;
        context.shadowBlur = 0;
      }

      if (shouldAnimate()) {
        animationFrame = window.requestAnimationFrame(draw);
      } else {
        animationFrame = 0;
      }
    };

    const stop = (): void => {
      if (animationFrame !== 0) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = 0;
      }
    };

    const render = (): void => {
      stop();
      draw(performance.now());
    };

    const start = (): void => {
      if (shouldAnimate() && animationFrame === 0) {
        animationFrame = window.requestAnimationFrame(draw);
      } else if (!shouldAnimate()) {
        render();
      }
    };

    const resize = (): void => {
      const bounds = canvas.getBoundingClientRect();
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      width = bounds.width;
      height = bounds.height;
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      traces = createCircuitTraces(width, height, variant);
      start();
    };

    const updatePointer = (event: PointerEvent): void => {
      if (!canTrackPointer) {
        return;
      }
      const bounds = canvas.getBoundingClientRect();
      const x = event.clientX - bounds.left;
      const y = event.clientY - bounds.top;
      pointer =
        x >= 0 && x <= bounds.width && y >= 0 && y <= bounds.height
          ? { x, y }
          : null;
    };

    const updateVisibility = (): void => {
      if (document.hidden || !isInView) {
        stop();
      } else {
        start();
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      isInView = entry.isIntersecting;
      updateVisibility();
    });

    observer.observe(canvas);
    resize();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", updateVisibility);
    if (canTrackPointer) {
      window.addEventListener("pointermove", updatePointer, { passive: true });
    }

    return () => {
      observer.disconnect();
      stop();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", updateVisibility);
      if (canTrackPointer) {
        window.removeEventListener("pointermove", updatePointer);
      }
    };
  }, [reducedMotion, variant]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
