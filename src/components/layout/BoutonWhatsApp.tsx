// Ce composant expose un accès WhatsApp flottant sur toutes les pages.
// Il reste absent si aucun numéro public n’a été configuré.

import { MessageCircle } from "lucide-react";

import { societeContent } from "@/content/societe";

/**
 * Affiche un lien WhatsApp flottant uniquement si le numéro est configuré.
 *
 * @throws {Error} Si le numéro WhatsApp configuré n’a pas un format accepté.
 * @returns Le lien de contact, ou rien lorsque la variable est vide.
 */
export function BoutonWhatsApp(): React.JSX.Element | null {
  const configuredPhone = process.env.NEXT_PUBLIC_WHATSAPP?.trim();

  if (!configuredPhone) {
    return null;
  }

  if (!/^\+?\d[\d\s().-]*$/.test(configuredPhone)) {
    throw new Error(
      "NEXT_PUBLIC_WHATSAPP doit contenir un numéro public au format international.",
    );
  }

  const phoneNumber = configuredPhone.replace(/\D/g, "");

  return (
    <a
      href={`https://wa.me/${phoneNumber}`}
      aria-label={societeContent.whatsappLabel}
      className="fixed right-4 bottom-4 z-40 inline-flex size-14 items-center justify-center rounded-full bg-brand-blue text-white shadow-lg transition-colors hover:bg-brand-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-blue motion-reduce:transition-none sm:right-6 sm:bottom-6"
    >
      <MessageCircle aria-hidden="true" className="size-6" />
    </a>
  );
}
