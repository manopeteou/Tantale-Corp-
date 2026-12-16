// Ce composant transforme les services en tuiles interactives inspirées du tableau périodique.
// Les blocs serveur restent visibles et complets sans JavaScript ou avec réduction du mouvement.
"use client";

import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
} from "motion/react";
import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";

import { useHydrated } from "@/lib/useHydrated";
import {
  motionDurations,
  motionEasing,
  motionOffsets,
  motionSprings,
} from "@/lib/motion";

type ServiceTileItem = {
  /** Identifiant stable de la tuile et du panneau de détails. */
  id: string;
  /** Libellés serveur du numéro, du symbole et du titre de la tuile. */
  trigger: ReactNode;
  /** Panneau de détails généré côté serveur. */
  detail: ReactNode;
  /** Fiche complète utilisée lorsque l’interactivité est indisponible. */
  staticContent: ReactNode;
};

type TuileElementProps = {
  /** Tuiles et panneaux préparés côté serveur à partir des contenus éditoriaux. */
  items: ServiceTileItem[];
};

/**
 * Affiche une liste statique de services ou des tuiles sélectionnables animées.
 *
 * @param props.items Contenus serveur de chaque tuile et de son détail.
 * @returns La grille accessible des services, animée uniquement si le mouvement est permis.
 */
export function TuileElement({ items }: TuileElementProps): React.JSX.Element {
  const isEnhanced = useHydrated();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const reducedMotion = useReducedMotion();
  const tileButtons = useRef(new Map<string, HTMLButtonElement>());

  const handleKeyDown = (event: KeyboardEvent<HTMLUListElement>): void => {
    if (event.key === "Escape") {
      if (selectedId) {
        tileButtons.current.get(selectedId)?.focus();
      }
      setSelectedId(null);
    }
  };

  if (!isEnhanced || reducedMotion) {
    return (
      <ul className="grid gap-6">
        {items.map((item) => (
          <li
            key={item.id}
            className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8"
          >
            {item.staticContent}
          </li>
        ))}
      </ul>
    );
  }

  return (
    <LayoutGroup id="services">
      <motion.ul
        onKeyDown={handleKeyDown}
        className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
      >
        {items.map((item) => {
          const isSelected = selectedId === item.id;
          const detailId = `service-detail-${item.id}`;

          return (
            <motion.li
              key={item.id}
              layout
              className={`service-tile-item relative rounded-lg ${
                isSelected ? "sm:col-span-2 lg:col-span-3" : ""
              }`}
              transition={{ layout: motionSprings.tile }}
            >
              <motion.div
                layout
                className={`grid gap-4 ${
                  isSelected ? "lg:grid-cols-2" : "grid-cols-1"
                }`}
              >
                <motion.button
                  type="button"
                  ref={(button) => {
                    if (button) {
                      tileButtons.current.set(item.id, button);
                    } else {
                      tileButtons.current.delete(item.id);
                    }
                  }}
                  layout
                  aria-expanded={isSelected}
                  aria-controls={isSelected ? detailId : undefined}
                  onClick={() => setSelectedId(isSelected ? null : item.id)}
                  className={`service-tile-button relative flex min-h-36 w-full flex-col items-start justify-between gap-5 rounded-lg border border-slate-200 bg-white p-6 text-left text-brand-navy shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue ${
                    isSelected ? "service-tile-button--selected" : ""
                  }`}
                  transition={{ layout: motionSprings.tile }}
                >
                  {item.trigger}
                </motion.button>
                <AnimatePresence initial={false}>
                  {isSelected ? (
                    <motion.div
                      key={detailId}
                      initial={{ opacity: 0, y: motionOffsets.revealY }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: motionOffsets.revealY }}
                      transition={{
                        duration: motionDurations.micro,
                        ease: motionEasing.standard,
                      }}
                      className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8"
                    >
                      {item.detail}
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </motion.div>
            </motion.li>
          );
        })}
      </motion.ul>
    </LayoutGroup>
  );
}
