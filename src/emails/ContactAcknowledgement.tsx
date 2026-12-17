// Ce modèle confirme au visiteur que son message a été transmis.
// Il ne reçoit pas les champs de demande, uniquement le nom déjà validé.
import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Text,
} from "@react-email/components";

import { emailContent } from "@/content/emails";

type ContactAcknowledgementProps = {
  /** Nom nettoyé du visiteur pour personnaliser la salutation. */
  name: string;
};

/**
 * Construit le courriel de confirmation envoyé lorsque l’e-mail est fourni.
 *
 * @param props.name Nom validé de la personne ayant soumis le formulaire.
 * @returns Arbre React Email aux couleurs de la charte.
 */
export function ContactAcknowledgement({
  name,
}: ContactAcknowledgementProps): React.JSX.Element {
  return (
    <Html lang="fr">
      <Head />
      <Preview>{emailContent.acknowledgementPreview}</Preview>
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
            {emailContent.acknowledgementTitle}
          </Heading>
          <Text>{name},</Text>
          <Text>{emailContent.acknowledgementBody}</Text>
          <Text style={{ color: "#1546A8", fontWeight: 700 }}>
            {emailContent.signature}
          </Text>
        </Container>
      </Body>
    </Html>
  );
}
