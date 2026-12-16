// Ce fichier centralise les paramètres de mouvement partagés par les vues.
// Les valeurs restent courtes pour préserver une interaction fluide sur mobile.
import type { CSSProperties } from "react";

/**
 * Durées communes aux transitions d’interface.
 */
export const motionDurations = {
  micro: 0.18,
  reveal: 0.42,
  pageEnter: 0.28,
  pathDraw: 0.85,
  pulse: 0.72,
  header: 0.22,
  highlight: 1.1,
  heroCircuitPeriod: 4200,
  heroCircuitStagger: 650,
  footerCircuitPeriod: 9200,
  footerCircuitStagger: 1400,
  contactParticleActive: 0.62,
  contactParticleLoop: 7.5,
  contactParticlePause: 2.8,
} as const;

/**
 * Courbes communes aux animations Motion non liées au ressort.
 */
export const motionEasing = {
  standard: "easeOut",
  layout: "easeInOut",
} as const;

/**
 * Ressorts réutilisables pour les tuiles, les boutons et les halos.
 */
export const motionSprings = {
  tile: { type: "spring", stiffness: 320, damping: 24, mass: 0.55 },
  node: { type: "spring", stiffness: 250, damping: 25, mass: 0.7 },
  halo: { stiffness: 90, damping: 28, mass: 0.8 },
} as const;

/**
 * Décalages spatiaux et temporels partagés par les effets de la phase 3 bis.
 */
export const motionOffsets = {
  revealY: 10,
  titleY: 8,
  titleDelay: 0.07,
  nodeDelay: 0.14,
  magnetic: 5,
  parallaxY: 14,
  parallaxScroll: 700,
  buttonLift: 2,
  magneticLift: 1,
  approachLift: 3,
  tileLift: 4,
  tileScale: 1.08,
  contactNodeScale: 1.03,
  serviceTiltDegrees: 4,
} as const;

/**
 * Variables CSS synchronisées avec les mêmes durées que les transitions Motion.
 */
export type MotionCssProperties = CSSProperties & {
  /** Durée des micro-interactions et boutons. */
  "--motion-micro": string;
  /** Durée du redimensionnement visuel de l’en-tête. */
  "--motion-header": string;
  /** Durée du pulse central du circuit de contact. */
  "--motion-pulse": string;
  /** Durée du signal d’arrivée sur une étape ciblée. */
  "--motion-highlight": string;
  /** Élévation CSS des boutons en interaction. */
  "--motion-button-lift": string;
  /** Élévation CSS des cartes d’approche. */
  "--motion-approach-lift": string;
  /** Élévation CSS des tuiles de service. */
  "--motion-tile-lift": string;
  /** Agrandissement des tuiles de service sélectionnées ou survolées. */
  "--motion-tile-scale": string;
  /** Agrandissement léger des nœuds de contact. */
  "--motion-contact-scale": string;
  /** Élévation CSS du conteneur des actions magnétiques. */
  "--motion-magnetic-lift": string;
};

/**
 * Variables CSS posées sur le body pour garder les transitions CSS cohérentes.
 */
export const motionCssVariables: MotionCssProperties = {
  "--motion-micro": `${motionDurations.micro * 1000}ms`,
  "--motion-header": `${motionDurations.header * 1000}ms`,
  "--motion-pulse": `${motionDurations.pulse * 1000}ms`,
  "--motion-highlight": `${motionDurations.highlight * 1000}ms`,
  "--motion-button-lift": `-${motionOffsets.buttonLift}px`,
  "--motion-approach-lift": `-${motionOffsets.approachLift}px`,
  "--motion-tile-lift": `-${motionOffsets.tileLift}px`,
  "--motion-tile-scale": String(motionOffsets.tileScale),
  "--motion-contact-scale": String(motionOffsets.contactNodeScale),
  "--motion-magnetic-lift": `-${motionOffsets.magneticLift}px`,
};
