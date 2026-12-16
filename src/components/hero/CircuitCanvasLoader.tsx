// Ce composant charge le décor canvas uniquement dans le navigateur.
// Le héros et son texte serveur ne dépendent pas du chargement des circuits.
"use client";

import dynamic from "next/dynamic";

const CircuitCanvas = dynamic(
  () => import("./CircuitCanvas").then((module) => module.CircuitCanvas),
  { ssr: false, loading: () => null },
);

/**
 * Charge le canvas du héros à part afin de ne pas retarder son contenu éditorial.
 *
 * @returns Le canvas décoratif différé ou rien pendant son chargement.
 */
export function CircuitCanvasLoader(): React.JSX.Element {
  return <CircuitCanvas />;
}
