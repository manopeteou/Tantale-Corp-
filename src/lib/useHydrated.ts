// Ce hook distingue le pré-rendu serveur de l’interface hydratée côté navigateur.
// Il permet d’activer les animations après hydratation sans masquer le HTML statique.

import { useSyncExternalStore } from "react";

function subscribeToHydration(): () => void {
  return () => undefined;
}

function getClientSnapshot(): boolean {
  return true;
}

function getServerSnapshot(): boolean {
  return false;
}

/**
 * Indique si React a terminé l’hydratation dans le navigateur.
 *
 * @returns `false` au pré-rendu, puis `true` après hydratation.
 */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    subscribeToHydration,
    getClientSnapshot,
    getServerSnapshot,
  );
}
