// Ce fichier fournit le document HTML commun à toutes les vues du blueprint.
// La langue française est déclarée ici pour l’accessibilité et le référencement.
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

import { constructionContent } from "@/content/construction";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: constructionContent.siteName,
  description: constructionContent.message,
};

/**
 * Affiche la structure HTML partagée par les pages de l’application.
 *
 * @param props.children Contenu de la page courante.
 * @returns Le document racine avec la langue du site déclarée.
 */
export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>): React.JSX.Element {
  return (
    <html lang="fr" className={cn("font-sans", geist.variable)}>
      <body>{children}</body>
    </html>
  );
}
