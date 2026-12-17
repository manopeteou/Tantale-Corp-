// Ce fichier vérifie l’ordre des contrôles serveur avec des services simulés.
// Aucun appel réseau, accès à la base ou secret n’est requis pendant les tests.
import { describe, expect, it, vi } from "vitest";

import { contactFormContent } from "../content/contact-form";
import { servicesContent } from "../content/services";
import {
  processContactSubmission,
  type ContactSubmissionDependencies,
} from "./contact-submission";

const validInput = {
  nom: "Amina Kossi",
  email: "amina@example.com",
  telephone: "",
  service: servicesContent.items[0].title,
  message: "Je souhaite discuter de mon projet numérique.",
  consentement: true,
  turnstileToken: "token-valide",
  honeypot: "",
};

/**
 * Fabrique des services simulés pour isoler le flux d’une demande.
 *
 * @param overrides Fonctions à remplacer pour le scénario testé.
 * @returns Les dépendances et leurs espions Vitest.
 */
function createDependencies(
  overrides: Partial<ContactSubmissionDependencies> = {},
): ContactSubmissionDependencies {
  return {
    checkRateLimit: vi.fn(async () => ({ allowed: true as const })),
    verifyTurnstile: vi.fn(async () => true),
    persist: vi.fn(async () => undefined),
    notify: vi.fn(async () => undefined),
    logFailure: vi.fn(),
    ...overrides,
  };
}

/**
 * Regroupe les scénarios de l’orchestration serveur.
 */
describe("processContactSubmission", () => {
  it("répond comme un succès au honeypot sans appeler les services", async () => {
    const dependencies = createDependencies();
    const result = await processContactSubmission(
      { ...validInput, honeypot: "robot" },
      "192.0.2.1",
      dependencies,
    );

    expect(result.status).toBe("success");
    expect(dependencies.checkRateLimit).not.toHaveBeenCalled();
    expect(dependencies.verifyTurnstile).not.toHaveBeenCalled();
    expect(dependencies.persist).not.toHaveBeenCalled();
  });

  it("indique le délai avant de réessayer lorsque la limite est atteinte", async () => {
    const dependencies = createDependencies({
      checkRateLimit: vi.fn(async () => ({
        allowed: false as const,
        retryAfterMinutes: 17,
      })),
    });
    const result = await processContactSubmission(
      validInput,
      "192.0.2.1",
      dependencies,
    );

    expect(result.message).toBe(contactFormContent.rateLimitError(17));
    expect(dependencies.logFailure).toHaveBeenCalledWith(
      "limitation",
      "RATE_LIMIT_EXCEEDED",
    );
    expect(dependencies.verifyTurnstile).not.toHaveBeenCalled();
    expect(dependencies.persist).not.toHaveBeenCalled();
  });

  it("ne persiste pas une demande lorsque Turnstile la refuse", async () => {
    const dependencies = createDependencies({
      verifyTurnstile: vi.fn(async () => false),
    });
    const result = await processContactSubmission(
      validInput,
      "192.0.2.1",
      dependencies,
    );

    expect(result.message).toBe(contactFormContent.turnstileError);
    expect(dependencies.logFailure).toHaveBeenCalledWith(
      "Turnstile",
      "VERIFICATION_REJECTED",
    );
    expect(dependencies.persist).not.toHaveBeenCalled();
    expect(dependencies.notify).not.toHaveBeenCalled();
  });

  it("journalise le code Prisma sans transmettre le message d’erreur", async () => {
    const databaseError = Object.assign(
      new Error("Échec lié à Amina Kossi, amina@example.com"),
      { code: "P1001" },
    );
    const logFailure = vi.fn();
    const dependencies = createDependencies({
      persist: vi.fn(async () => {
        throw databaseError;
      }),
      logFailure,
    });
    const result = await processContactSubmission(
      validInput,
      "192.0.2.1",
      dependencies,
    );

    expect(result.status).toBe("error");
    expect(dependencies.logFailure).toHaveBeenCalledWith(
      "base de données",
      "P1001",
    );
    expect(JSON.stringify(logFailure.mock.calls)).not.toContain(
      "amina@example.com",
    );
  });

  it("journalise l’échec d’e-mail tout en conservant le succès de la demande", async () => {
    const dependencies = createDependencies({
      notify: vi.fn(async () => {
        throw Object.assign(new Error("réponse Resend"), {
          code: "RESEND_RATE_LIMITED",
        });
      }),
    });
    const result = await processContactSubmission(
      validInput,
      "192.0.2.1",
      dependencies,
    );

    expect(result.status).toBe("success");
    expect(dependencies.logFailure).toHaveBeenCalledWith(
      "e-mail",
      "RESEND_RATE_LIMITED",
    );
  });

  it("journalise les erreurs de validation sans y associer les valeurs saisies", async () => {
    const dependencies = createDependencies();
    const result = await processContactSubmission(
      { ...validInput, nom: "A", telephone: "", email: "" },
      "192.0.2.1",
      dependencies,
    );

    expect(result.status).toBe("error");
    expect(dependencies.logFailure).toHaveBeenCalledWith(
      "validation",
      "ZodError",
    );
  });
});
