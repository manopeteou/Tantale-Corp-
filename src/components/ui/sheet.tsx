// Ce fichier adapte le primitive Dialog de Radix en panneau latéral shadcn.
// Les états s’appuient sur des transitions CSS simples, sans bibliothèque d’animation.
"use client";

import * as React from "react";
import { cn } from "cn";
import { Dialog as SheetPrimitive } from "radix-ui";
import { XIcon } from "lucide-react";

import { societeContent } from "@/content/societe";

/**
 * Regroupe l’état et le contexte d’accessibilité du panneau Sheet.
 *
 * @param props Propriétés du Dialog Radix, dont l’état contrôlé et ses callbacks.
 * @returns La racine du primitive Sheet.
 */
function Sheet(
  props: React.ComponentProps<typeof SheetPrimitive.Root>,
): React.JSX.Element {
  return <SheetPrimitive.Root data-slot="sheet" {...props} />;
}

/**
 * Expose le déclencheur accessible fourni par Radix.
 *
 * @param props Propriétés natives du déclencheur Radix.
 * @returns Le déclencheur qui ouvre ou ferme le panneau.
 */
function SheetTrigger(
  props: React.ComponentProps<typeof SheetPrimitive.Trigger>,
): React.JSX.Element {
  return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />;
}

/**
 * Expose un déclencheur accessible qui ferme le panneau.
 *
 * @param props Propriétés natives du bouton de fermeture Radix.
 * @returns Le bouton qui ferme le panneau Sheet.
 */
function SheetClose(
  props: React.ComponentProps<typeof SheetPrimitive.Close>,
): React.JSX.Element {
  return <SheetPrimitive.Close data-slot="sheet-close" {...props} />;
}

/**
 * Rend le contenu du panneau dans le portal Radix.
 *
 * @param props Propriétés natives du portal Radix.
 * @returns Le portal qui place le panneau au-dessus du document.
 */
function SheetPortal(
  props: React.ComponentProps<typeof SheetPrimitive.Portal>,
): React.JSX.Element {
  return <SheetPrimitive.Portal data-slot="sheet-portal" {...props} />;
}

/**
 * Affiche le voile situé derrière le panneau.
 *
 * @param props Propriétés natives du voile Radix, incluant la classe optionnelle.
 * @returns Le voile qui distingue le panneau du contenu sous-jacent.
 */
function SheetOverlay({
  className,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Overlay>): React.JSX.Element {
  return (
    <SheetPrimitive.Overlay
      data-slot="sheet-overlay"
      className={cn(
        "fixed inset-0 z-50 bg-black/30 opacity-0 transition-opacity duration-150 supports-backdrop-filter:backdrop-blur-xs data-[state=open]:opacity-100 data-[state=closed]:opacity-0",
        className,
      )}
      {...props}
    />
  );
}

type SheetContentProps = React.ComponentProps<typeof SheetPrimitive.Content> & {
  /** Côté de l’écran où le panneau est ancré. */
  side?: "top" | "right" | "bottom" | "left";
  /** Indique si le bouton de fermeture visible doit être rendu. */
  showCloseButton?: boolean;
};

/**
 * Affiche le panneau Sheet et son bouton de fermeture localisé.
 *
 * @param props.side Côté de l’écran où le panneau apparaît.
 * @param props.showCloseButton Affiche ou masque le bouton de fermeture visible.
 * @param props.className Classes supplémentaires appliquées au panneau.
 * @param props.children Contenu accessible du panneau.
 * @returns Le panneau latéral contenu dans un portal.
 */
function SheetContent({
  className,
  children,
  side = "right",
  showCloseButton = true,
  ...props
}: SheetContentProps): React.JSX.Element {
  return (
    <SheetPortal>
      <SheetOverlay />
      <SheetPrimitive.Content
        data-slot="sheet-content"
        data-side={side}
        className={cn(
          "fixed z-50 flex flex-col gap-4 bg-popover bg-clip-padding text-sm text-popover-foreground shadow-lg opacity-0 transition-opacity duration-150 ease-in-out data-[side=bottom]:inset-x-0 data-[side=bottom]:bottom-0 data-[side=bottom]:h-auto data-[side=bottom]:border-t data-[side=left]:inset-y-0 data-[side=left]:left-0 data-[side=left]:h-full data-[side=left]:w-3/4 data-[side=left]:border-r data-[side=right]:inset-y-0 data-[side=right]:right-0 data-[side=right]:h-full data-[side=right]:w-3/4 data-[side=right]:border-l data-[side=top]:inset-x-0 data-[side=top]:top-0 data-[side=top]:h-auto data-[side=top]:border-b data-[side=left]:sm:max-w-sm data-[side=right]:sm:max-w-sm data-[state=open]:opacity-100 data-[state=closed]:opacity-0",
          className,
        )}
        {...props}
      >
        {children}
        {showCloseButton && (
          <SheetPrimitive.Close data-slot="sheet-close" asChild>
            <button
              type="button"
              aria-label={societeContent.closeMenuLabel}
              className="absolute top-3 right-3 inline-flex size-9 items-center justify-center rounded-md text-brand-navy transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
            >
              <XIcon aria-hidden="true" className="size-4" />
            </button>
          </SheetPrimitive.Close>
        )}
      </SheetPrimitive.Content>
    </SheetPortal>
  );
}

/**
 * Fournit une zone de titre cohérente au début d’un Sheet.
 *
 * @param props Propriétés natives du conteneur HTML, dont className.
 * @returns Le conteneur de l’en-tête du panneau.
 */
function SheetHeader({
  className,
  ...props
}: React.ComponentProps<"div">): React.JSX.Element {
  return (
    <div
      data-slot="sheet-header"
      className={cn("flex flex-col gap-0.5 p-4", className)}
      {...props}
    />
  );
}

/**
 * Fournit une zone d’actions cohérente au bas d’un Sheet.
 *
 * @param props Propriétés natives du conteneur HTML, dont className.
 * @returns Le conteneur de pied du panneau.
 */
function SheetFooter({
  className,
  ...props
}: React.ComponentProps<"div">): React.JSX.Element {
  return (
    <div
      data-slot="sheet-footer"
      className={cn("mt-auto flex flex-col gap-2 p-4", className)}
      {...props}
    />
  );
}

/**
 * Expose le titre annoncé par les technologies d’assistance.
 *
 * @param props Propriétés natives du titre Radix, dont className.
 * @returns Le titre accessible du panneau.
 */
function SheetTitle({
  className,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Title>): React.JSX.Element {
  return (
    <SheetPrimitive.Title
      data-slot="sheet-title"
      className={cn(
        "font-heading text-base font-medium text-foreground",
        className,
      )}
      {...props}
    />
  );
}

/**
 * Expose la description associée au titre accessible du panneau.
 *
 * @param props Propriétés natives de la description Radix, dont className.
 * @returns La description accessible du panneau.
 */
function SheetDescription({
  className,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Description>): React.JSX.Element {
  return (
    <SheetPrimitive.Description
      data-slot="sheet-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

export {
  Sheet,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
};
