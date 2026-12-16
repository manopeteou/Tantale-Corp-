// Cette trace indique la progression de lecture sans ajouter de contenu visuel intrusif.
// Elle disparaît en réduction du mouvement et ne modifie jamais la mise en page.
"use client";

import { motion, useReducedMotion, useScroll } from "motion/react";

/**
 * Affiche une fine ligne de progression fixée au bord supérieur de la fenêtre.
 *
 * @returns Une trace décorative animée ou rien si le mouvement est réduit.
 */
export function ReadingProgress(): React.JSX.Element | null {
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  if (reducedMotion) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      className="reading-progress"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
