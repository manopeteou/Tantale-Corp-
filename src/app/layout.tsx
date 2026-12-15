// Ce fichier compose le shell partagé des routes App Router du blueprint.
// La police est embarquée par Next.js pour éviter une requête de police externe côté navigateur.
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter } from "next/font/google";

import { BoutonWhatsApp } from "@/components/layout/BoutonWhatsApp";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { constructionContent } from "@/content/construction";
import { societeContent } from "@/content/societe";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: societeContent.siteName,
  description: constructionContent.message,
  icons: {
    icon: "/logos/04_icone_couleur.svg",
  },
};

/**
 * Affiche le document HTML et les éléments persistants sur chaque route.
 *
 * @param props.children Contenu de la page courante.
 * @returns Le document racine en français, avec navigation et contenu principal.
 */
export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>): React.JSX.Element {
  return (
    <html lang="fr" className={inter.variable}>
      <body>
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
      </body>
    </html>
  );
}
