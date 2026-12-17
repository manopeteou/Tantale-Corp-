// Ce fichier orchestre l’ordre des contrôles du formulaire sans dépendre des services.
// L’injection des étapes permet de tester l’anti-spam et les erreurs sans réseau.
import { contactFormContent } from "../content/contact-form";
import { contactFormSchema, type ContactFormData } from "./validation";

/**
 * Résultat de la limitation, avec un délai exploitable si la demande est refusée.
 */
export type ContactRateLimitResult =
  { allowed: true } | { allowed: false; retryAfterMinutes: number };

/**
 * Étapes autorisées dans les journaux techniques sans données de demande.
 */
export type ContactSubmissionFailureStage =
  "limitation" | "Turnstile" | "validation" | "base de données" | "e-mail";

/**
 * Résultat sérialisable renvoyé par l’action serveur au formulaire.
 */
export type ContactSubmissionResult = {
  /** État rendu dans le formulaire après le traitement. */
  status: "success" | "error";
  /** Message français affiché et annoncé au visiteur. */
  message: string;
  /** Erreurs de validation associées aux champs concernés. */
  fieldErrors?: Partial<Record<keyof ContactFormData, string>>;
};

/**
 * Dépendances d’infrastructure substituables dans les tests unitaires.
 */
export type ContactSubmissionDependencies = {
  /** Vérifie la limite glissante pour l’adresse source, sans la persister. */
  checkRateLimit: (
    clientAddress: string | null,
  ) => Promise<ContactRateLimitResult>;
  /** Vérifie le jeton Turnstile auprès de Cloudflare. */
  verifyTurnstile: (
    token: string,
    clientAddress: string | null,
  ) => Promise<boolean>;
  /** Enregistre les champs validés dans Prisma. */
  persist: (data: ContactFormData) => Promise<void>;
  /** Envoie les courriels après la persistance, sans bloquer le succès métier. */
  notify: (data: ContactFormData) => Promise<void>;
  /** Journalise une étape et un identifiant technique expurgé, jamais les données. */
  logFailure: (
    stage: ContactSubmissionFailureStage,
    errorIdentifier: string,
  ) => void;
};

const successResult: ContactSubmissionResult = {
  status: "success",
  message: contactFormContent.successTitle,
};

const errorResult: ContactSubmissionResult = {
  status: "error",
  message: contactFormContent.serverError,
};

/**
 * Extrait uniquement un nom ou code d’erreur à syntaxe contrôlée.
 *
 * @param error Erreur d’infrastructure qui peut contenir des détails sensibles.
 * @returns Identifiant technique ou valeur générique, sans le message d’erreur.
 */
function getSafeErrorIdentifier(error: unknown): string {
  if (typeof error !== "object" || error === null) {
    return "UnknownError";
  }

  const record = error as { code?: unknown; name?: unknown };
  for (const candidate of [record.code, record.name]) {
    if (
      typeof candidate === "string" &&
      /^(?:[A-Z][A-Z0-9_]{2,63}|[A-Z][A-Za-z0-9]*(?:Error|Exception))$/u.test(
        candidate,
      )
    ) {
      return candidate;
    }
  }

  return "UnknownError";
}

/**
 * Vérifie dans l’ordre honeypot, débit, Turnstile, schéma, base et e-mail.
 *
 * @param input Valeurs non fiables soumises depuis le navigateur.
 * @param clientAddress Adresse requête utilisée uniquement pour la limitation.
 * @param dependencies Accès injectés aux services externes.
 * @returns Succès générique ou erreur exploitable par le formulaire.
 */
export async function processContactSubmission(
  input: unknown,
  clientAddress: string | null,
  dependencies: ContactSubmissionDependencies,
): Promise<ContactSubmissionResult> {
  const submitted =
    typeof input === "object" && input !== null
      ? (input as Record<string, unknown>)
      : {};

  if (
    typeof submitted.honeypot === "string" &&
    submitted.honeypot.trim() !== ""
  ) {
    return successResult;
  }

  let rateLimit: ContactRateLimitResult;
  try {
    rateLimit = await dependencies.checkRateLimit(clientAddress);
  } catch (error) {
    dependencies.logFailure("limitation", getSafeErrorIdentifier(error));
    return errorResult;
  }

  if (!rateLimit.allowed) {
    dependencies.logFailure("limitation", "RATE_LIMIT_EXCEEDED");
    return {
      status: "error",
      message: contactFormContent.rateLimitError(rateLimit.retryAfterMinutes),
    };
  }

  const token =
    typeof submitted.turnstileToken === "string"
      ? submitted.turnstileToken
      : "";
  let verified: boolean;
  try {
    verified = await dependencies.verifyTurnstile(token, clientAddress);
  } catch (error) {
    dependencies.logFailure("Turnstile", getSafeErrorIdentifier(error));
    return {
      status: "error",
      message: contactFormContent.turnstileError,
    };
  }

  if (!verified) {
    dependencies.logFailure("Turnstile", "VERIFICATION_REJECTED");
    return {
      status: "error",
      message: contactFormContent.turnstileError,
    };
  }

  const parsed = contactFormSchema.safeParse(submitted);
  if (!parsed.success) {
    dependencies.logFailure("validation", "ZodError");
    const flattened = parsed.error.flatten().fieldErrors;
    const fieldErrors: Partial<Record<keyof ContactFormData, string>> = {};

    const fieldNames = [
      "nom",
      "email",
      "telephone",
      "service",
      "message",
      "consentement",
    ] as const;
    for (const field of fieldNames) {
      const message = flattened[field]?.[0];
      if (message) {
        fieldErrors[field] = message;
      }
    }

    return {
      status: "error",
      message: contactFormContent.requiredError,
      fieldErrors,
    };
  }

  try {
    await dependencies.persist(parsed.data);
  } catch (error) {
    dependencies.logFailure("base de données", getSafeErrorIdentifier(error));
    return errorResult;
  }

  try {
    await dependencies.notify(parsed.data);
  } catch (error) {
    dependencies.logFailure("e-mail", getSafeErrorIdentifier(error));
  }

  return successResult;
}
