// Ce module fournit la composition graphique commune aux images de partage.
// Il lit uniquement des ressources versionnées et n’appelle aucun service distant.
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

import { societeContent } from "@/content/societe";

// NOTE: Satori attend un élément <img> ; cette exception ne concerne que le logo local des cartes de partage.
/* eslint-disable @next/next/no-img-element */

/** Dimensions standard de la carte de partage générée. */
export const socialImageSize = {
  width: 1200,
  height: 630,
};

/** Texte alternatif de l’image, réutilisant l’identité et l’accroche du site. */
export const socialImageAlt = `${societeContent.name} — ${societeContent.tagline}`;

// NOTE: Satori ne lit ni le WOFF2 de next/font ni les polices variables ; cette instance Sora 600 statique est réservée aux images sociales.
/**
 * Génère une image de partage au style du site et avec ses ressources locales.
 *
 * @returns ImageResponse PNG destinée aux métadonnées Open Graph et Twitter.
 */
export async function createSocialImageResponse(): Promise<ImageResponse> {
  const [logo, sora] = await Promise.all([
    readFile(join(process.cwd(), "public", "logos", "04_icone_couleur.png")),
    readFile(join(process.cwd(), "public", "fonts", "sora-600.ttf")),
  ]);
  const logoData = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        alignItems: "center",
        gap: 52,
        padding: 72,
        color: "#FFFFFF",
        background: "linear-gradient(135deg, #0A1A44 0%, #1546A8 100%)",
        fontFamily: "Sora",
      }}
    >
      <img
        src={logoData}
        alt={societeContent.headerLogoAlt}
        width={280}
        height={280}
      />
      <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        <div style={{ fontSize: 64, fontWeight: 600 }}>
          {societeContent.name}
        </div>
        <div
          style={{
            maxWidth: 700,
            color: "#38BDF8",
            fontSize: 42,
            fontWeight: 600,
            lineHeight: 1.25,
          }}
        >
          {societeContent.tagline}
        </div>
      </div>
    </div>,
    {
      ...socialImageSize,
      fonts: [
        {
          name: "Sora",
          data: sora,
          style: "normal",
          weight: 600,
        },
      ],
    },
  );
}
