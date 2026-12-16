// Ce fichier adapte le Dialog Radix en panneau latéral shadcn/ui sans animation.
// Le primitive conserve le focus, la fermeture clavier et le comportement modal accessibles.
"use client";

import * as React from "react";
import { Dialog } from "radix-ui";
import { XIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { societeContent } from "@/content/societe";

/**
 * Regroupe l’état contrôlé du panneau latéral.
 *
 * @param props Propriétés du Dialog Radix, dont l’état et ses callbacks.
 * @returns La racine du primitive Sheet.
 */
function Sheet(
  props: React.ComponentProps<typeof Dialog.Root>,
): React.JSX.Element {
  return <Dialog.Root data-slot="sheet" {...props} />;
}

/**
 * Expose le déclencheur accessible fourni par Radix.
 *
 * @param props Propriétés natives du déclencheur Radix.
 * @returns Le déclencheur qui ouvre ou ferme le panneau.
 */
function SheetTrigger(
  props: React.ComponentProps<typeof Dialog.Trigger>,
): React.JSX.Element {
  return <Dialog.Trigger data-slot="sheet-trigger" {...props} />;
}

/**
 * Expose le titre annoncé par les technologies d’assistance.
 *
 * @param props Propriétés natives du titre Radix.
 * @returns Le titre accessible du panneau.
 */
function SheetTitle(
  props: React.ComponentProps<typeof Dialog.Title>,
): React.JSX.Element {
  return <Dialog.Title data-slot="sheet-title" {...props} />;
}

/**
 * Expose la description associée au titre du panneau.
 *
 * @param props Propriétés natives de la description Radix.
 * @returns La description accessible du panneau.
 */
function SheetDescription(
  props: React.ComponentProps<typeof Dialog.Description>,
): React.JSX.Element {
  return <Dialog.Description data-slot="sheet-description" {...props} />;
}

type SheetContentProps = React.ComponentProps<typeof Dialog.Content> & {
  /** Côté de l’écran où le panneau est ancré. */
  side?: "left" | "right";
  /** Indique si le bouton de fermeture visible doit être rendu. */
  showCloseButton?: boolean;
};

/**
 * Affiche le panneau Sheet dans un portal avec son voile et son bouton de fermeture.
 *
 * @param props.side Côté de l’écran où le panneau apparaît.
 * @param props.showCloseButton Affiche ou masque le bouton de fermeture.
 * @param props.className Classes supplémentaires appliquées au panneau.
 * @param props.children Contenu accessible du panneau.
 * @returns Le panneau modal rendu dans un portal.
 */
function SheetContent({
  side = "right",
  showCloseButton = true,
  className,
  children,
  ...props
}: SheetContentProps): React.JSX.Element {
  const sideClass = side === "right" ? "right-0 border-l" : "left-0 border-r";

  return (
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 z-50 bg-brand-navy/50" />
      <Dialog.Content
        data-slot="sheet-content"
        data-side={side}
        className={cn(
          "fixed inset-y-0 z-50 w-4/5 max-w-sm overflow-y-auto bg-white p-6 text-brand-navy shadow-xl focus:outline-none",
          sideClass,
          className,
        )}
        {...props}
      >
        {children}
        {showCloseButton ? (
          <Dialog.Close asChild>
            <button
              type="button"
              aria-label={societeContent.closeMenuLabel}
              className="absolute top-3 right-3 inline-flex size-11 items-center justify-center rounded-md text-brand-navy hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
            >
              <XIcon aria-hidden="true" className="size-5" />
            </button>
          </Dialog.Close>
        ) : null}
      </Dialog.Content>
    </Dialog.Portal>
  );
}

export { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger };
