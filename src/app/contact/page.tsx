// Cette route affiche les coordonnées renseignées et le contact WhatsApp.
// Le formulaire de contact est réservé à la phase 4 et n’est pas rendu ici.
import type { Metadata } from "next";

import { ContactDetails } from "@/components/content/ContactDetails";
import { PageTitle } from "@/components/ui/PageTitle";
import { CircuitSeparator } from "@/components/ui/CircuitSeparator";
import { Reveal } from "@/components/ui/Reveal";
import { createPageMetadata, pagesContent } from "@/content/pages";

export const metadata: Metadata = createPageMetadata(
  pagesContent.contact.metadata,
);

/**
 * Affiche la page Contact et les coordonnées actuellement configurées.
 *
 * @returns Le contenu de la page Contact, sans formulaire.
 */
export default function ContactPage(): React.JSX.Element {
  return (
    <Reveal className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <section>
        <PageTitle
          lines={[pagesContent.contact.title]}
          className="text-3xl font-semibold text-brand-navy sm:text-4xl"
        />
        <div className="mt-8">
          <ContactDetails />
        </div>
        {/* TODO: Ajouter le formulaire de contact lors de la phase 4, sans l’afficher avant. */}
      </section>
      <CircuitSeparator />
    </Reveal>
  );
}
