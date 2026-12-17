// Ce module configure la fenêtre glissante et l’applique avant la vérification.
// Seule une empreinte de l’adresse source est envoyée à Upstash.
import { createHash } from "node:crypto";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

import type { ContactRateLimitResult } from "./contact-submission";

let limiter: Ratelimit | undefined;

type RateLimitConfig = {
  /** Nombre maximal de soumissions avant refus. */
  max: number;
  /** Durée de la fenêtre glissante, en minutes. */
  windowMinutes: number;
};

/**
 * Lit les limites configurables et applique les valeurs par défaut par contexte.
 *
 * @returns Limite et fenêtre validées pour la prochaine initialisation Upstash.
 * @throws Si une variable configurée n’est pas un entier positif sûr.
 */
function getRateLimitConfig(): RateLimitConfig {
  const defaultMax = process.env.NODE_ENV === "development" ? 50 : 5;

  function readPositiveInteger(
    name: string,
    value: string | undefined,
    fallback: number,
  ): number {
    if (value === undefined || value.trim() === "") {
      return fallback;
    }

    const parsed = Number(value);
    if (!Number.isSafeInteger(parsed) || parsed < 1) {
      const error = Object.assign(
        new Error("rate_limit_configuration_invalid"),
        { code: `${name}_INVALID` },
      );
      error.name = "RateLimitConfigurationError";
      throw error;
    }

    return parsed;
  }

  return {
    max: readPositiveInteger(
      "RATE_LIMIT_MAX",
      process.env.RATE_LIMIT_MAX,
      defaultMax,
    ),
    windowMinutes: readPositiveInteger(
      "RATE_LIMIT_WINDOW_MIN",
      process.env.RATE_LIMIT_WINDOW_MIN,
      60,
    ),
  };
}

/**
 * Vérifie la limite glissante configurée pour une adresse source.
 *
 * @param clientAddress Adresse réseau temporaire, absente si le proxy ne l’a pas transmise.
 * @returns Autorisation ou délai restant en minutes avant une nouvelle tentative.
 */
export async function checkContactRateLimit(
  clientAddress: string | null,
): Promise<ContactRateLimitResult> {
  if (!limiter) {
    const config = getRateLimitConfig();
    limiter = new Ratelimit({
      redis: Redis.fromEnv(),
      limiter: Ratelimit.slidingWindow(config.max, `${config.windowMinutes} m`),
      analytics: false,
      prefix: "tantale:contact",
    });
  }

  const addressHash = createHash("sha256")
    .update(clientAddress ?? "adresse-indisponible")
    .digest("hex");
  const result = await limiter.limit(addressHash);

  if (result.success) {
    return { allowed: true };
  }

  return {
    allowed: false,
    retryAfterMinutes: Math.max(
      1,
      Math.ceil((result.reset - Date.now()) / 60_000),
    ),
  };
}
