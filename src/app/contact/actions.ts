// Cette action reçoit les demandes du formulaire et orchestre les services serveur.
// Les contrôles sont ordonnés et aucune donnée personnelle ne passe dans les journaux.
"use server";

import { headers } from "next/headers";

import {
  processContactSubmission,
  type ContactSubmissionResult,
} from "@/lib/contact-submission";
import { getDb } from "@/lib/db";
import { sendContactEmails } from "@/lib/mail";
import { checkContactRateLimit } from "@/lib/ratelimit";

const turnstileEndpoint =
  "https://challenges.cloudflare.com/turnstile/v0/siteverify";

/**
 * Traite une soumission du formulaire et retourne un état sans données privées.
 *
 * @param input Valeurs non fiables envoyées par le navigateur.
 * @returns État français à afficher dans le formulaire.
 */
export async function submitContactAction(
  input: unknown,
): Promise<ContactSubmissionResult> {
  const requestHeaders = await headers();
  const clientAddress =
    requestHeaders.get("cf-connecting-ip") ??
    requestHeaders.get("x-real-ip") ??
    requestHeaders.get("x-forwarded-for")?.split(",").at(-1)?.trim() ??
    null;

  return processContactSubmission(input, clientAddress, {
    checkRateLimit: checkContactRateLimit,
    verifyTurnstile: async (token) => {
      const secret = process.env.TURNSTILE_SECRET_KEY;
      if (!secret || !token) {
        return false;
      }

      const parameters = new URLSearchParams({
        secret,
        response: token,
      });
      const response = await fetch(turnstileEndpoint, {
        method: "POST",
        headers: { "content-type": "application/x-www-form-urlencoded" },
        body: parameters,
        signal: AbortSignal.timeout(8000),
      });
      if (!response.ok) {
        throw new Error("turnstile_http_error");
      }

      const payload: unknown = await response.json();
      return (
        typeof payload === "object" &&
        payload !== null &&
        "success" in payload &&
        payload.success === true
      );
    },
    persist: async (data) => {
      await getDb().demandeContact.create({
        data: {
          nom: data.nom,
          email: data.email,
          telephone: data.telephone,
          service: data.service,
          message: data.message,
          consentAt: new Date(),
        },
      });
    },
    notify: sendContactEmails,
    logFailure: (stage, errorIdentifier) => {
      console.error(`[contact] étape=${stage} erreur=${errorIdentifier}`);
    },
  });
}
