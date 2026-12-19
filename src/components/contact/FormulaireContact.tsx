// Ce composant gère l’interactivité, la validation locale et le jeton Turnstile.
// Les contenus restent fournis depuis src/content et le serveur revalide chaque envoi.
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Check, LoaderCircle } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Script from "next/script";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";

import { submitContactAction } from "@/app/contact/actions";
import { Button } from "@/components/ui/Button";
import { contactFormContent } from "@/content/contact-form";
import { servicesContent } from "@/content/services";
import { motionDurations, motionSprings } from "@/lib/motion";
import {
  contactFormSchema,
  type ContactFormData,
  type ContactFormInput,
} from "@/lib/validation";

type TurnstileOptions = {
  /** Clé publique du site, sans secret. */
  sitekey: string;
  /** Callback appelé après validation du visiteur. */
  callback: (token: string) => void;
  /** Réinitialise l’état local lorsque le jeton expire. */
  "expired-callback": () => void;
  /** Informe l’interface d’une erreur de chargement ou de vérification. */
  "error-callback": () => void;
};

declare global {
  interface Window {
    turnstile?: {
      /** Monte un widget géré par Cloudflare dans le conteneur fourni. */
      render: (container: HTMLElement, options: TurnstileOptions) => string;
      /** Renouvelle un jeton qui ne peut plus être réutilisé. */
      reset: (widgetId?: string) => void;
      /** Démonte le widget à la fermeture de la route. */
      remove: (widgetId: string) => void;
    };
  }
}

type FormulaireContactProps = {
  /** Clé publique Turnstile destinée au navigateur, sans clé secrète. */
  turnstileSiteKey: string;
  /** Lien téléphonique utilisé comme recours en cas d’erreur d’enregistrement. */
  phoneHref: string;
  /** Lien WhatsApp prérempli utilisé comme recours en cas d’erreur. */
  whatsappHref: string;
};

const serviceOptions = [
  ...servicesContent.items.map((service) => service.title),
  contactFormContent.serviceOtherLabel,
];

/**
 * Affiche le formulaire, ses erreurs accessibles et ses états de confirmation.
 *
 * @param props.turnstileSiteKey Clé publique fournie par Cloudflare.
 * @param props.phoneHref Destination téléphonique directe si elle est renseignée.
 * @param props.whatsappHref Destination WhatsApp directe si elle est renseignée.
 * @returns Formulaire validé localement et envoyé par Server Action.
 */
export function FormulaireContact({
  turnstileSiteKey,
  phoneHref,
  whatsappHref,
}: FormulaireContactProps): React.JSX.Element {
  const widgetContainer = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [turnstileMessage, setTurnstileMessage] = useState("");
  const [resultMessage, setResultMessage] = useState("");
  const [resetGeneration, setResetGeneration] = useState(0);
  const [isSuccess, setIsSuccess] = useState(false);
  const reducedMotion = useReducedMotion();
  const form = useForm<ContactFormInput, undefined, ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      nom: "",
      email: "",
      telephone: "",
      service: "",
      message: "",
      consentement: false,
    },
    shouldFocusError: true,
  });

  const mountTurnstile = useCallback((): void => {
    if (
      !turnstileSiteKey ||
      !window.turnstile ||
      !widgetContainer.current ||
      widgetId.current
    ) {
      return;
    }

    widgetId.current = window.turnstile.render(widgetContainer.current, {
      sitekey: turnstileSiteKey,
      callback: (token) => {
        setTurnstileToken(token);
        setTurnstileMessage("");
      },
      "expired-callback": () => {
        setTurnstileToken("");
        setTurnstileMessage(contactFormContent.turnstileError);
      },
      "error-callback": () => {
        setTurnstileToken("");
        setTurnstileMessage(contactFormContent.turnstileUnavailable);
      },
    });
  }, [turnstileSiteKey]);

  useEffect(() => {
    mountTurnstile();
    return () => {
      if (widgetId.current && window.turnstile) {
        window.turnstile.remove(widgetId.current);
        widgetId.current = null;
      }
    };
  }, [mountTurnstile]);

  useEffect(() => {
    if (resetGeneration > 0 && widgetId.current && window.turnstile) {
      window.turnstile.reset(widgetId.current);
    }
  }, [resetGeneration]);

  const requestTurnstileReset = (): void => {
    setTurnstileToken("");
    setResetGeneration((generation) => generation + 1);
  };

  const onSubmit: SubmitHandler<ContactFormData> = async (data) => {
    setResultMessage("");
    setTurnstileMessage("");

    if (!turnstileToken) {
      setTurnstileMessage(
        turnstileSiteKey
          ? contactFormContent.turnstileError
          : contactFormContent.turnstileUnavailable,
      );
      document.getElementById("contact-turnstile-widget")?.focus();
      return;
    }

    let result: Awaited<ReturnType<typeof submitContactAction>>;
    try {
      result = await submitContactAction({
        ...data,
        turnstileToken,
        honeypot,
      });
    } catch {
      setResultMessage(contactFormContent.serverError);
      requestTurnstileReset();
      return;
    }

    if (result.status === "success") {
      setIsSuccess(true);
      setResultMessage(result.fieldErrors ? "" : result.message);
      return;
    }

    setResultMessage(result.message);
    if (result.fieldErrors) {
      const fieldNames = [
        "nom",
        "email",
        "telephone",
        "service",
        "message",
        "consentement",
      ] as const;
      let firstError = true;
      for (const field of fieldNames) {
        const message = result.fieldErrors[field];
        if (message) {
          form.setError(
            field,
            { type: "server", message },
            { shouldFocus: firstError },
          );
          firstError = false;
        }
      }
    }
    requestTurnstileReset();
  };

  if (isSuccess) {
    return (
      <motion.section
        aria-live="polite"
        className="contact-form-success glass-panel"
        initial={reducedMotion ? false : { opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={motionSprings.node}
      >
        <motion.svg
          aria-hidden="true"
          viewBox="0 0 64 48"
          className="contact-form-success-circuit"
        >
          <motion.path
            d="M3 24h18l8 10 13-21 7 11h12"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={reducedMotion ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{
              duration: motionDurations.pathDraw,
              ease: "easeInOut",
            }}
          />
        </motion.svg>
        <span className="contact-form-success-icon">
          <Check aria-hidden="true" className="size-6" />
        </span>
        <h3 className="text-xl font-semibold text-brand-navy">
          {contactFormContent.successTitle}
        </h3>
        <p>{contactFormContent.successDescription}</p>
        <p className="sr-only">{resultMessage}</p>
      </motion.section>
    );
  }

  return (
    <>
      {turnstileSiteKey ? (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
          strategy="afterInteractive"
          onLoad={mountTurnstile}
          onError={() =>
            setTurnstileMessage(contactFormContent.turnstileUnavailable)
          }
        />
      ) : null}
      <form
        className="contact-form space-y-5"
        noValidate
        onSubmit={form.handleSubmit(onSubmit)}
      >
        <div className="contact-form-honeypot" aria-hidden="true">
          <label htmlFor="contact-website">
            {contactFormContent.honeypotLabel}
          </label>
          <input
            id="contact-website"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(event) => setHoneypot(event.target.value)}
          />
        </div>

        <div className="contact-form-grid">
          <div className="contact-form-field">
            <label htmlFor="contact-nom">{contactFormContent.fields.nom}</label>
            <input
              id="contact-nom"
              placeholder={contactFormContent.placeholders.nom}
              autoComplete="name"
              aria-invalid={Boolean(form.formState.errors.nom)}
              aria-describedby={
                form.formState.errors.nom ? "contact-nom-error" : undefined
              }
              {...form.register("nom")}
            />
            <p
              id="contact-nom-error"
              className="contact-form-error"
              aria-live="polite"
            >
              {form.formState.errors.nom?.message}
            </p>
          </div>

          <div className="contact-form-field">
            <label htmlFor="contact-email">
              {contactFormContent.fields.email}
            </label>
            <input
              id="contact-email"
              type="email"
              inputMode="email"
              placeholder={contactFormContent.placeholders.email}
              autoComplete="email"
              aria-invalid={Boolean(form.formState.errors.email)}
              aria-describedby={
                form.formState.errors.email ? "contact-email-error" : undefined
              }
              {...form.register("email")}
            />
            <p
              id="contact-email-error"
              className="contact-form-error"
              aria-live="polite"
            >
              {form.formState.errors.email?.message}
            </p>
          </div>

          <div className="contact-form-field">
            <label htmlFor="contact-telephone">
              {contactFormContent.fields.telephone}
            </label>
            <input
              id="contact-telephone"
              type="tel"
              inputMode="tel"
              placeholder={contactFormContent.placeholders.telephone}
              autoComplete="tel"
              aria-invalid={Boolean(form.formState.errors.telephone)}
              aria-describedby={
                form.formState.errors.telephone
                  ? "contact-telephone-error"
                  : undefined
              }
              {...form.register("telephone")}
            />
            <p
              id="contact-telephone-error"
              className="contact-form-error"
              aria-live="polite"
            >
              {form.formState.errors.telephone?.message}
            </p>
          </div>

          <div className="contact-form-field">
            <label htmlFor="contact-service">
              {contactFormContent.fields.service}
            </label>
            <select
              id="contact-service"
              aria-invalid={Boolean(form.formState.errors.service)}
              aria-describedby={
                form.formState.errors.service
                  ? "contact-service-error"
                  : undefined
              }
              {...form.register("service")}
            >
              <option value="">
                {contactFormContent.placeholders.service}
              </option>
              {serviceOptions.map((service) => (
                <option key={service} value={service}>
                  {service}
                </option>
              ))}
            </select>
            <p
              id="contact-service-error"
              className="contact-form-error"
              aria-live="polite"
            >
              {form.formState.errors.service?.message}
            </p>
          </div>

          <div className="contact-form-field contact-form-field--full">
            <label htmlFor="contact-message">
              {contactFormContent.fields.message}
            </label>
            <textarea
              id="contact-message"
              rows={5}
              placeholder={contactFormContent.placeholders.message}
              aria-invalid={Boolean(form.formState.errors.message)}
              aria-describedby={
                form.formState.errors.message
                  ? "contact-message-error"
                  : undefined
              }
              {...form.register("message")}
            />
            <p
              id="contact-message-error"
              className="contact-form-error"
              aria-live="polite"
            >
              {form.formState.errors.message?.message}
            </p>
          </div>
        </div>

        <div className="contact-form-consent">
          <input
            id="contact-consent"
            type="checkbox"
            aria-invalid={Boolean(form.formState.errors.consentement)}
            aria-describedby={
              form.formState.errors.consentement
                ? "contact-consent-error"
                : undefined
            }
            {...form.register("consentement")}
          />
          <div>
            <label htmlFor="contact-consent">
              {contactFormContent.fields.consentement}
            </label>{" "}
            <Link href="/confidentialite" className="contact-form-privacy-link">
              {contactFormContent.consentLinkLabel}
            </Link>
            <p
              id="contact-consent-error"
              className="contact-form-error"
              aria-live="polite"
            >
              {form.formState.errors.consentement?.message}
            </p>
          </div>
        </div>

        <div className="contact-form-turnstile">
          <span className="contact-form-label">
            {contactFormContent.turnstileLabel}
          </span>
          <div
            id="contact-turnstile-widget"
            ref={widgetContainer}
            role="group"
            tabIndex={-1}
            aria-label={contactFormContent.turnstileLabel}
            className="contact-form-turnstile-widget"
          />
          <p className="contact-form-error" aria-live="polite">
            {turnstileMessage}
          </p>
        </div>

        {resultMessage ? (
          <p
            role="alert"
            className="contact-form-result contact-form-result--error"
            aria-live="assertive"
          >
            {resultMessage}
          </p>
        ) : null}

        <div className="contact-form-submit">
          <Button
            type="submit"
            disabled={form.formState.isSubmitting}
            className="contact-form-submit-button"
          >
            {form.formState.isSubmitting ? (
              <LoaderCircle
                aria-hidden="true"
                className="size-4 animate-spin"
              />
            ) : null}
            {form.formState.isSubmitting
              ? contactFormContent.pendingLabel
              : contactFormContent.submitLabel}
          </Button>
          {form.formState.isSubmitting ? (
            <span className="sr-only" role="status" aria-live="polite">
              {contactFormContent.pendingLabel}
            </span>
          ) : null}
        </div>

        {resultMessage && (phoneHref || whatsappHref) ? (
          <nav
            aria-label={contactFormContent.directPhoneLabel}
            className="contact-form-direct-links"
          >
            {phoneHref ? (
              <Button href={phoneHref} tone="secondary" size="compact">
                {contactFormContent.directPhoneLabel}
              </Button>
            ) : null}
            {whatsappHref ? (
              <Button href={whatsappHref} tone="secondary" size="compact">
                {contactFormContent.directWhatsappLabel}
              </Button>
            ) : null}
          </nav>
        ) : null}
      </form>
    </>
  );
}
