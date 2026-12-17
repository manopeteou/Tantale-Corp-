// Ce fichier vérifie les limites fonctionnelles du schéma partagé.
// Les cas couvrent les coordonnées, le consentement et les longueurs de message.
import { describe, expect, it } from "vitest";

import { contactFormContent } from "../content/contact-form";
import { servicesContent } from "../content/services";
import { contactFormSchema } from "./validation";

const validInput = {
  nom: "  Amina   Kossi ",
  email: "amina@example.com",
  telephone: "",
  service: servicesContent.items[0].title,
  message: "Je souhaite discuter de mon projet numérique.",
  consentement: true,
};

/**
 * Regroupe les scénarios de validation du formulaire de contact.
 */
describe("contactFormSchema", () => {
  it("accepte et normalise une demande avec une adresse e-mail", () => {
    const result = contactFormSchema.safeParse(validInput);

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.nom).toBe("Amina Kossi");
      expect(result.data.telephone).toBeUndefined();
    }
  });

  it("accepte un téléphone sans adresse e-mail", () => {
    const result = contactFormSchema.safeParse({
      ...validInput,
      email: "",
      telephone: "+228 90-12-34-56",
    });

    expect(result.success).toBe(true);
  });

  it("refuse l’absence simultanée d’e-mail et de téléphone", () => {
    const result = contactFormSchema.safeParse({
      ...validInput,
      email: "",
      telephone: "",
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.flatten().fieldErrors.email).toContain(
        contactFormContent.contactMethodError,
      );
    }
  });

  it("refuse un consentement non coché", () => {
    const result = contactFormSchema.safeParse({
      ...validInput,
      consentement: false,
    });

    expect(result.success).toBe(false);
  });

  it("refuse les messages trop courts ou trop longs", () => {
    const shortMessage = contactFormSchema.safeParse({
      ...validInput,
      message: "Court",
    });
    const longMessage = contactFormSchema.safeParse({
      ...validInput,
      message: "a".repeat(2001),
    });

    expect(shortMessage.success).toBe(false);
    expect(longMessage.success).toBe(false);
  });

  it("rejette les caractères de contrôle même dans les coordonnées facultatives", () => {
    const result = contactFormSchema.safeParse({
      ...validInput,
      email: "\t",
    });

    expect(result.success).toBe(false);
  });
});
