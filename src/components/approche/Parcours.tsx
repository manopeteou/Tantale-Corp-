// Ce composant relie les étapes de l’approche par un tracé SVG animé au défilement.
// Les libellés des étapes restent des nœuds serveur et visibles sans JavaScript.
"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";

import { useHydrated } from "@/lib/useHydrated";

type ParcoursStepContent = {
  /** Clé stable issue du contenu des étapes. */
  id: string;
  /** Identifiant de fragment ciblé depuis les cartes d’accueil. */
  anchorId: string;
  /** Numéro et titre rendus côté serveur. */
  content: ReactNode;
};

type ParcoursProps = {
  /** Étapes préparées côté serveur à partir de src/content/approche.ts. */
  steps: ParcoursStepContent[];
};

type ParcoursStepProps = {
  /** Fragment qui permet de cibler l’étape depuis la page d’accueil. */
  anchorId: string;
  /** Progression générale du tracé de circuit. */
  progress: MotionValue<number>;
  /** Position logique de cette étape dans le parcours. */
  index: number;
  /** Désactive le changement d’opacité lorsque le mouvement doit rester statique. */
  isAnimated: boolean;
  /** Contenu éditorial rendu côté serveur. */
  children: ReactNode;
};

/**
 * Anime le nœud lumineux correspondant au franchissement de chaque étape.
 *
 * @param props.anchorId Identifiant de fragment de l’étape.
 * @param props.progress Progression partagée du tracé.
 * @param props.index Position de l’étape.
 * @param props.isAnimated Indique si l’opacité suit le tracé.
 * @param props.children Numéro et libellé fournis côté serveur.
 * @returns Une étape sémantique avec un indicateur décoratif animé.
 */
function ParcoursStep({
  anchorId,
  progress,
  index,
  isAnimated,
  children,
}: ParcoursStepProps): React.JSX.Element {
  const start = index / 3;
  const light = useTransform(
    progress,
    [Math.max(0, start - 0.04), Math.min(1, start + 0.14)],
    [0.2, 1],
  );

  return (
    <li
      id={anchorId}
      className="approche-card-target relative min-h-28 rounded-lg border border-slate-200 bg-white p-6 pl-12 md:pl-6"
    >
      <motion.span
        aria-hidden="true"
        style={{ opacity: isAnimated ? light : 1 }}
        className="absolute top-1/2 left-4 z-20 size-3 -translate-y-1/2 rounded-full bg-brand-cyan shadow-[0_0_14px_#38BDF8] md:top-3 md:left-1/2 md:translate-x-[-50%] md:translate-y-0"
      />
      <div className="relative z-20 md:pt-8">{children}</div>
    </li>
  );
}

/**
 * Présente les étapes avec une ligne verticale mobile et horizontale sur grand écran.
 *
 * @param props.steps Étapes server-rendered de l’approche.
 * @returns Le parcours statique ou lié au défilement selon la préférence de mouvement.
 */
export function Parcours({ steps }: ParcoursProps): React.JSX.Element {
  const listRef = useRef<HTMLOListElement>(null);
  const isEnhanced = useHydrated();
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 0.78", "end 0.25"],
  });

  const isAnimated = isEnhanced && !reducedMotion;

  return (
    <ol
      ref={listRef}
      className="relative mt-10 grid gap-8 md:grid-cols-3 md:gap-6"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 36 400"
        preserveAspectRatio="none"
        className="pointer-events-none absolute top-0 left-0 z-10 h-full w-9 md:hidden"
      >
        <motion.path
          d="M18 56V200V344"
          fill="none"
          stroke="#38BDF8"
          strokeWidth="3"
          strokeLinecap="round"
          style={{ pathLength: isAnimated ? scrollYProgress : 1 }}
        />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 1000 128"
        preserveAspectRatio="none"
        className="pointer-events-none absolute top-0 left-0 z-10 hidden h-full w-full md:block"
      >
        <motion.path
          d="M166 12H500H834"
          fill="none"
          stroke="#38BDF8"
          strokeWidth="3"
          strokeLinecap="round"
          style={{ pathLength: isAnimated ? scrollYProgress : 1 }}
        />
      </svg>
      {steps.map((step, index) => (
        <ParcoursStep
          key={step.id}
          anchorId={step.anchorId}
          progress={scrollYProgress}
          index={index}
          isAnimated={isAnimated}
        >
          {step.content}
        </ParcoursStep>
      ))}
    </ol>
  );
}
