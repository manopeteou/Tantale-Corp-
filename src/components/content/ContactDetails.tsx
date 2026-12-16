// Ce composant affiche uniquement les coordonnées définies dans l’environnement.
// Les contacts manquants sont masqués sans valeur de remplacement.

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

  if (!phone && !email && !address && !whatsapp) {
    return null;
  }

  return (
    <address
      aria-label={societeContent.contactDetailsTitle}
      className="flex flex-col items-start gap-5 not-italic"
    >
      {phone ? (
        <p>
          <span className="font-semibold">{societeContent.phoneLabel}: </span>
          <a
            href={`tel:${phone.replace(/\s/g, "")}`}
            className="text-brand-blue underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
          >
            {phone}
          </a>
        </p>
      ) : null}
      {email ? (
        <p>
          <span className="font-semibold">{societeContent.emailLabel}: </span>
          <a
            href={`mailto:${email}`}
            className="text-brand-blue underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
          >
            {email}
          </a>
        </p>
      ) : null}
      {address ? (
        <p>
          <span className="font-semibold">{societeContent.addressLabel}: </span>
          <span>{address}</span>
        </p>
      ) : null}
      {whatsapp ? (
        <a
          href={`https://wa.me/${whatsapp}?text=${whatsappMessage}`}
          aria-label={societeContent.whatsappLabel}
          className="motion-interactive inline-flex min-h-12 items-center justify-center rounded-md bg-brand-blue px-5 font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan"
        >
          {pagesContent.contact.whatsappLinkLabel}
        </a>
      ) : null}
    </address>
  );
}
