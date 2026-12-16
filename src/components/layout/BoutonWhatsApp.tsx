// Ce composant expose un accès WhatsApp flottant sur toutes les pages.
// Il reste absent si aucun numéro public n’a été configuré.

import { MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/Button";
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
    <Button
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      aria-label={societeContent.whatsappLabel}
      className="global-whatsapp-button fixed right-4 bottom-4 z-40 size-14 rounded-full p-0 sm:right-6 sm:bottom-6"
    >
      <MessageCircle aria-hidden="true" className="size-6" />
    </Button>
  );
}
