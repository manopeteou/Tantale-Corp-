// Ce fichier normalise le numéro public utilisé par les liens WhatsApp.
// Une valeur non vide mais invalide est signalée au lieu d’être masquée.

/**
 * Normalise un numéro WhatsApp public pour l’URL `wa.me`.
 *
 * @param value Valeur de `NEXT_PUBLIC_WHATSAPP`, éventuellement absente.
 * @returns Le numéro composé de chiffres, ou null si la variable est vide.
 * @throws {Error} Si la variable contient une valeur non vide au format invalide.
 */
export function getWhatsAppPhoneNumber(
  value: string | undefined,
): string | null {
  const trimmedValue = value?.trim();

  if (!trimmedValue) {
    return null;
  }

  if (!/^\+?[\d\s().-]+$/.test(trimmedValue)) {
    throw new Error(
      "NEXT_PUBLIC_WHATSAPP doit contenir un numéro de téléphone.",
    );
  }

  const phoneNumber = trimmedValue.replace(/\D/g, "");

  if (!phoneNumber) {
    throw new Error("NEXT_PUBLIC_WHATSAPP doit contenir au moins un chiffre.");
  }

  return phoneNumber;
}
