// Ce fichier définit le schéma commun au formulaire navigateur et à l’action.
// Les transformations normalisent les textes avant validation et enregistrement.
import { z } from "zod";

import { contactFormContent } from "../content/contact-form";
import { servicesContent } from "../content/services";

const serviceOptions = [
  ...servicesContent.items.map((service) => service.title),
  contactFormContent.serviceOtherLabel,
] as const;

const normalizedText = z
  .string()
  .superRefine((value, context) => {
    if (/[\u0000-\u001f\u007f-\u009f]/u.test(value)) {
      context.addIssue({
        code: "custom",
        message: contactFormContent.controlCharacterError,
      });
    }
  })
  .transform((value) => value.replace(/\s+/gu, " ").trim());

const optionalEmail = normalizedText
  .transform((value) => (value === "" ? undefined : value))
  .pipe(z.email({ error: contactFormContent.emailError }).optional());

const optionalPhone = normalizedText
  .transform((value) => (value === "" ? undefined : value))
  .pipe(
    z
      .string()
      .max(30, { error: contactFormContent.phoneError })
      .regex(/^\+?(?=.*\d)[\d -]+$/u, {
        error: contactFormContent.phoneError,
      })
      .optional(),
  );

/**
 * Schéma unique du formulaire, avec nettoyage et validation des coordonnées.
 */
export const contactFormSchema = z
  .object({
    nom: normalizedText.pipe(
      z
        .string()
        .min(2, { error: contactFormContent.nameError })
        .max(100, { error: contactFormContent.nameError }),
    ),
    email: optionalEmail,
    telephone: optionalPhone,
    service: normalizedText.pipe(
      z.enum(serviceOptions, { error: contactFormContent.serviceError }),
    ),
    message: normalizedText.pipe(
      z
        .string()
        .min(10, { error: contactFormContent.messageMinError })
        .max(2000, { error: contactFormContent.messageMaxError }),
    ),
    consentement: z.boolean().refine((value) => value, {
      error: contactFormContent.consentError,
    }),
  })
  .superRefine((values, context) => {
    if (!values.email && !values.telephone) {
      context.addIssue({
        code: "custom",
        path: ["email"],
        message: contactFormContent.contactMethodError,
      });
    }
  });

/**
 * Valeurs brutes acceptées par les contrôles du formulaire.
 */
export type ContactFormInput = z.input<typeof contactFormSchema>;

/**
 * Valeurs nettoyées et validées pour l’action serveur et Prisma.
 */
export type ContactFormData = z.output<typeof contactFormSchema>;
