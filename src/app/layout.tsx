// Ce fichier compose le shell partagé des routes App Router du blueprint.
// next/font embarque Inter avec le site afin d’éviter une requête de police du navigateur.
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter } from "next/font/google";
import { MotionConfig } from "motion/react";

import { BoutonWhatsApp } from "@/components/layout/BoutonWhatsApp";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { societeContent } from "@/content/societe";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: societeContent.name,
  description: societeContent.description,
  icons: {
    icon: "/logos/04_icone_couleur.svg",
  },
  openGraph: {
    title: societeContent.name,
    description: societeContent.description,
    type: "website",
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
    <html lang="fr" className={inter.variable}>
      <body>
        <MotionConfig reducedMotion="user">
          <a
            href="#contenu"
            className="skip-link rounded-sm bg-white px-4 py-3 font-semibold text-brand-navy shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
          >
            {societeContent.skipLink}
          </a>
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
