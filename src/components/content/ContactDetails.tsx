// Ce composant affiche uniquement les coordonnées définies dans l’environnement.
// Les contacts manquants sont masqués sans valeur de remplacement.

import {
  CircuitContact,
  type ContactChannel,
} from "@/components/contact/CircuitContact";
import { pagesContent } from "@/content/pages";
import { societeContent } from "@/content/societe";
import { getWhatsAppPhoneNumber } from "@/lib/whatsapp";

/**
 * Affiche les coordonnées publiques renseignées et le lien WhatsApp prérempli.
 *
 * @returns La liste accessible des coordonnées disponibles, ou rien si elles sont absentes.
 */
export function ContactDetails(): React.JSX.Element | null {
  const phone = process.env.NEXT_PUBLIC_PHONE?.trim();
  const email = process.env.NEXT_PUBLIC_EMAIL?.trim();
  const address = process.env.NEXT_PUBLIC_ADDRESS?.trim();
  const whatsapp = getWhatsAppPhoneNumber(process.env.NEXT_PUBLIC_WHATSAPP);
  const whatsappMessage = encodeURIComponent(
    pagesContent.contact.whatsappMessage,
  );

  const channels: ContactChannel[] = [];

  if (phone) {
    channels.push({
      id: "phone",
      label: societeContent.phoneLabel,
      value: phone,
      href: `tel:${phone.replace(/\s/g, "")}`,
      ariaLabel: `${societeContent.phoneLabel} ${phone}, ${societeContent.phoneAriaPrefix} ${phone}`,
    });
  }
  if (whatsapp) {
    channels.push({
      id: "whatsapp",
      label: societeContent.whatsappActionLabel,
      value: whatsapp,
      href: `https://wa.me/${whatsapp}?text=${whatsappMessage}`,
      ariaLabel: `${societeContent.whatsappActionLabel} ${whatsapp}`,
      target: "_blank",
      rel: "noopener noreferrer",
    });
  }
  if (email) {
    channels.push({
      id: "email",
      label: societeContent.emailLabel,
      value: email,
      href: `mailto:${email}?subject=${encodeURIComponent(
        pagesContent.contact.emailSubject,
      )}`,
      ariaLabel: `${societeContent.emailLabel} ${email}`,
    });
  }
  if (address) {
    channels.push({
      id: "address",
      label: societeContent.addressLabel,
      value: address,
      href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        address,
      )}`,
      ariaLabel: `${societeContent.addressLabel} ${address}`,
      target: "_blank",
      rel: "noopener noreferrer",
    });
  }

  if (channels.length === 0) {
    return null;
  }

  return (
    <CircuitContact
      channels={channels}
      regionLabel={societeContent.contactDetailsTitle}
      centralLabel={pagesContent.contact.centralCircuitLabel}
      actionsLabel={societeContent.contactActionsLabel}
      phoneActionLabel={societeContent.phoneActionLabel}
      whatsappActionLabel={societeContent.whatsappActionLabel}
      copyLabel={societeContent.copyPhoneLabel}
      copyAriaPrefix={societeContent.copyPhoneAriaPrefix}
      copySuccess={societeContent.copyPhoneSuccess}
      copyError={societeContent.copyPhoneError}
    />
  );
}
