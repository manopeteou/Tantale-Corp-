// Ce fichier compose le shell partagé des routes App Router du blueprint.
// next/font embarque les trois familles utilisées sans requête de police du navigateur.
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { DM_Sans, IBM_Plex_Mono, Sora } from "next/font/google";
import { MotionConfig } from "motion/react";

import { BoutonWhatsApp } from "@/components/layout/BoutonWhatsApp";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ReadingProgress } from "@/components/ui/ReadingProgress";
import { societeContent } from "@/content/societe";
import { motionCssVariables } from "@/lib/motion";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-titre",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-texte",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-detail",
  display: "swap",
});

export const metadata: Metadata = {
  title: societeContent.name,
  description: societeContent.description,
  metadataBase: new URL(societeContent.siteUrl),
  manifest: "/manifest.webmanifest",
  openGraph: {
    title: societeContent.name,
    description: societeContent.description,
    type: "website",
    locale: "fr_FR",
    siteName: societeContent.name,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: societeContent.tagline,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: societeContent.name,
    description: societeContent.description,
    images: ["/twitter-image"],
  },
};

/**
 * Affiche le document HTML et les éléments persistants sur chaque route.
 *
 * @param props.children Contenu de la page courante.
 * @returns Le document racine français avec navigation et zone principale.
 */
export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>): React.JSX.Element {
  return (
    <html
      lang="fr"
      className={`${sora.variable} ${dmSans.variable} ${ibmPlexMono.variable}`}
      data-scroll-behavior="smooth"
    >
      <body style={motionCssVariables}>
        <MotionConfig reducedMotion="user">
          <svg
            aria-hidden="true"
            focusable="false"
            className="glass-filter-definitions"
          >
            <filter
              id="glass-refraction"
              x="-10%"
              y="-10%"
              width="120%"
              height="120%"
              colorInterpolationFilters="sRGB"
            >
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.012 0.02"
                numOctaves="1"
                seed="7"
                result="texture"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="texture"
                scale="3"
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </svg>
          <a
            href="#contenu"
            className="skip-link rounded-sm bg-white px-4 py-3 font-semibold text-brand-navy shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
          >
            {societeContent.skipLink}
          </a>
          <ReadingProgress />
          <Header />
          <main id="contenu" tabIndex={-1}>
            {children}
          </main>
          <Footer />
          <BoutonWhatsApp />
        </MotionConfig>
      </body>
    </html>
  );
}
