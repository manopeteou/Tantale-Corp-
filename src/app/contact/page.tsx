// Cette route juxtapose le circuit de coordonnées et le formulaire de contact.
// Les secrets restent côté serveur ; seule la clé publique Turnstile est transmise.
import type { Metadata } from "next";

import { ContactDetails } from "@/components/content/ContactDetails";
import { FormulaireContact } from "@/components/contact/FormulaireContact";
import { PageTitle } from "@/components/ui/PageTitle";
import { CircuitSeparator } from "@/components/ui/CircuitSeparator";
import { Reveal } from "@/components/ui/Reveal";
import { contactFormContent } from "@/content/contact-form";
import { createPageMetadata, pagesContent } from "@/content/pages";
import { getWhatsAppPhoneNumber } from "@/lib/whatsapp";

export const metadata: Metadata = createPageMetadata(
  pagesContent.contact.metadata,
);

/**
 * Affiche les coordonnées configurées et le formulaire anti-spam.
 *
 * @returns Le contenu de la page Contact avec circuit et formulaire.
 */
export default function ContactPage(): React.JSX.Element {
  const phone = process.env.NEXT_PUBLIC_PHONE?.trim();
  const whatsapp = getWhatsAppPhoneNumber(process.env.NEXT_PUBLIC_WHATSAPP);
  const whatsappMessage = encodeURIComponent(
    pagesContent.contact.whatsappMessage,
  );

  return (
    <Reveal className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <section>
        <PageTitle
          lines={[pagesContent.contact.title]}
          className="text-3xl font-semibold text-brand-navy sm:text-4xl"
        />
        <div className="contact-page-content mt-8">
          <div className="min-w-0">
            <ContactDetails />
          </div>
          <div className="min-w-0">
            <h2 className="mb-5 text-2xl font-semibold text-brand-navy">
              {contactFormContent.title}
            </h2>
            <FormulaireContact
              turnstileSiteKey={
                process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() ?? ""
              }
              phoneHref={phone ? `tel:${phone.replace(/\s/gu, "")}` : ""}
              whatsappHref={
                whatsapp
                  ? `https://wa.me/${whatsapp}?text=${whatsappMessage}`
                  : ""
              }
            />
          </div>
        </div>
      </section>
      <CircuitSeparator />
    </Reveal>
  );
}
