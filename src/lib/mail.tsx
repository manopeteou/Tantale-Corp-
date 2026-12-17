// Ce module envoie les notifications et accusés de réception via Resend.
// Les en-têtes sont fixes ou issus de variables serveur, jamais de texte libre.
import { Resend } from "resend";

import { emailContent } from "@/content/emails";
import { ContactAcknowledgement } from "@/emails/ContactAcknowledgement";
import { ContactNotification } from "@/emails/ContactNotification";
import type { ContactFormData } from "@/lib/validation";

let resendClient: Resend | undefined;

class ContactEmailDeliveryError extends Error {
  readonly code: string;

  constructor(code: string) {
    super("contact_email_delivery_failed");
    this.name = "ContactEmailDeliveryError";
    this.code = code;
  }
}

/**
 * Réduit une erreur Resend à un identifiant sans texte libre ni donnée personnelle.
 *
 * @param error Erreur ou réponse de rejet renvoyée par Resend.
 * @returns Code expurgé à journaliser côté serveur.
 */
function getEmailErrorCode(error: unknown): string {
  if (typeof error !== "object" || error === null) {
    return "RESEND_DELIVERY_FAILED";
  }

  const record = error as { code?: unknown; name?: unknown };
  for (const candidate of [record.code, record.name]) {
    if (
      typeof candidate === "string" &&
      /^(?:[A-Z][A-Z0-9_]{2,63}|[A-Z][A-Za-z0-9]*(?:Error|Exception))$/u.test(
        candidate,
      )
    ) {
      const normalized = candidate.toUpperCase();
      return normalized.startsWith("RESEND_")
        ? normalized
        : `RESEND_${normalized}`;
    }
  }

  return "RESEND_DELIVERY_FAILED";
}

/**
 * Envoie la notification d’équipe et, si possible, l’accusé au visiteur.
 *
 * @param request Données nettoyées et validées à transmettre.
 * @returns Une promesse résolue après les envois demandés.
 * @throws Si la configuration manque ou si Resend refuse un message.
 */
export async function sendContactEmails(
  request: ContactFormData,
): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const recipient = process.env.CONTACT_TO_EMAIL;

  if (!apiKey || !from || !recipient) {
    throw new ContactEmailDeliveryError("RESEND_CONFIGURATION_MISSING");
  }

  resendClient ??= new Resend(apiKey);

  let deliveryErrorCode: string | null = null;
  const recordDeliveryFailure = (error: unknown): void => {
    deliveryErrorCode ??= getEmailErrorCode(error);
  };

  try {
    const notification = await resendClient.emails.send({
      from,
      to: recipient,
      subject: emailContent.notificationSubject,
      react: <ContactNotification request={request} />,
    });

    if (notification.error) {
      recordDeliveryFailure(notification.error);
    }
  } catch (error) {
    recordDeliveryFailure(error);
  }

  if (request.email) {
    try {
      const acknowledgement = await resendClient.emails.send({
        from,
        to: request.email,
        subject: emailContent.acknowledgementSubject,
        react: <ContactAcknowledgement name={request.nom} />,
      });

      if (acknowledgement.error) {
        recordDeliveryFailure(acknowledgement.error);
      }
    } catch (error) {
      recordDeliveryFailure(error);
    }
  }

  if (deliveryErrorCode) {
    throw new ContactEmailDeliveryError(deliveryErrorCode);
  }
}
