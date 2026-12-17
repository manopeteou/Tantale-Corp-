// Ce fichier centralise les textes et choix du formulaire de contact.
// Il est partagé par son interface, les erreurs serveur et la page légale.

/**
 * Libellés français du formulaire de demande de contact.
 */
export const contactFormContent = {
  title: "Envoyer une demande",
  fields: {
    nom: "Nom",
    email: "E-mail",
    telephone: "Téléphone",
    service: "Service souhaité",
    message: "Message",
    consentement:
      "J’accepte que mes données soient utilisées pour répondre à ma demande.",
  },
  placeholders: {
    nom: "Votre nom",
    email: "vous@exemple.com",
    telephone: "Votre numéro de téléphone",
    message: "Décrivez votre besoin",
    service: "Choisissez un service",
  },
  serviceOtherLabel: "Autre / je ne sais pas encore",
  consentLinkLabel: "Consulter la politique de confidentialité",
  submitLabel: "Envoyer la demande",
  pendingLabel: "Envoi en cours…",
  successTitle: "Votre demande a bien été envoyée.",
  successDescription:
    "Merci pour votre message. Tantale Corp reviendra vers vous.",
  serverError:
    "L’envoi n’a pas abouti. Vous pouvez nous contacter directement par téléphone ou WhatsApp.",
  rateLimitError: (minutes: number) =>
    `Trop de tentatives. Vous pourrez réessayer dans ${minutes} minute${minutes > 1 ? "s" : ""}.`,
  turnstileError:
    "La vérification anti-spam n’a pas abouti. Veuillez réessayer.",
  turnstileUnavailable:
    "La vérification anti-spam est momentanément indisponible.",
  turnstileLabel: "Vérification anti-spam",
  honeypotLabel: "Laisser ce champ vide",
  directPhoneLabel: "Appeler Tantale Corp",
  directWhatsappLabel: "Contacter Tantale Corp sur WhatsApp",
  emailError: "Saisissez une adresse e-mail valide.",
  phoneError: "Saisissez un numéro avec chiffres, espaces, + ou tirets.",
  nameError: "Le nom doit contenir entre 2 et 100 caractères.",
  serviceError: "Choisissez un service dans la liste.",
  messageMinError: "Le message doit contenir au moins 10 caractères.",
  messageMaxError: "Le message ne peut pas dépasser 2 000 caractères.",
  consentError: "Votre consentement est nécessaire pour envoyer la demande.",
  contactMethodError: "Indiquez un e-mail ou un téléphone.",
  controlCharacterError: "Ce champ contient un caractère non autorisé.",
  requiredError: "Ce champ est obligatoire.",
};
