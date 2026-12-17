// Ce modèle présente à l’équipe les champs validés d’une demande de contact.
// React Email échappe les valeurs de contenu ; aucun champ utilisateur ne compose un en-tête.
import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Section,
  Text,
} from "@react-email/components";

import { emailContent } from "@/content/emails";
import type { ContactFormData } from "@/lib/validation";

type ContactNotificationProps = {
  /** Données déjà nettoyées par le schéma commun du formulaire. */
  request: ContactFormData;
};

/**
 * Construit le courriel de notification destiné à l’équipe.
 *
 * @param props.request Champs validés de la demande à traiter.
 * @returns Arbre React Email au style de la charte.
 */
export function ContactNotification({
  request,
}: ContactNotificationProps): React.JSX.Element {
  return (
    <Html lang="fr">
      <Head />
      <Preview>{emailContent.notificationPreview}</Preview>
      <Body
        style={{ backgroundColor: "#f4f7fc", fontFamily: "Arial, sans-serif" }}
      >
        <Container
          style={{
            margin: "32px auto",
            padding: "32px",
            backgroundColor: "#ffffff",
            borderRadius: "12px",
            color: "#0A1A44",
          }}
        >
          <Heading style={{ color: "#0A1A44", fontSize: "22px" }}>
            {emailContent.notificationTitle}
          </Heading>
          <Section>
            <Text>
              <strong>{emailContent.nameLabel} :</strong> {request.nom}
            </Text>
            <Text>
              <strong>{emailContent.emailLabel} :</strong>{" "}
              {request.email ?? emailContent.noEmail}
            </Text>
            <Text>
              <strong>{emailContent.phoneLabel} :</strong>{" "}
              {request.telephone ?? emailContent.noPhone}
            </Text>
            <Text>
              <strong>{emailContent.serviceLabel} :</strong> {request.service}
            </Text>
            <Text>
              <strong>{emailContent.messageLabel} :</strong>
            </Text>
            <Text style={{ whiteSpace: "pre-wrap" }}>{request.message}</Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}
