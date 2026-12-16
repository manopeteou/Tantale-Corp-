// Ce composant expose un accès WhatsApp flottant sur toutes les pages.
// Il reste absent si aucun numéro public n’a été configuré.

import { MessageCircle } from "lucide-react";

import { pagesContent } from "@/content/pages";
import { societeContent } from "@/content/societe";
import { getWhatsAppPhoneNumber } from "@/lib/whatsapp";

/**
 * Affiche un lien WhatsApp flottant uniquement si le numéro est renseigné.
 *
 * @returns Le lien WhatsApp, ou rien si sa variable d’environnement est vide.
 */
export function BoutonWhatsApp(): React.JSX.Element | null {
  const phoneNumber = getWhatsAppPhoneNumber(process.env.NEXT_PUBLIC_WHATSAPP);

  if (!phoneNumber) {
    return null;
  }

  const message = encodeURIComponent(pagesContent.contact.whatsappMessage);

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      aria-label={societeContent.whatsappLabel}
      className="motion-interactive fixed right-4 bottom-4 z-40 inline-flex size-14 items-center justify-center rounded-full bg-brand-blue text-white shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan sm:right-6 sm:bottom-6"
    >
      <MessageCircle aria-hidden="true" className="size-6" />
    </a>
  );
}
