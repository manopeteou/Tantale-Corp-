// Ce composant fournit l’en-tête fixe et les navigations du site.
// L’interactivité client se limite à l’état actif et au menu mobile accessible.
"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MenuIcon } from "lucide-react";
import { useState } from "react";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { societeContent } from "@/content/societe";

/**
 * Affiche le logo, les liens actifs et le menu latéral mobile.
 *
 * @returns L’en-tête partagé des pages du site.
 */
export function Header(): React.JSX.Element {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label={societeContent.headerLogoAlt}
          className="shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-blue"
        >
          <Image
            src="/logos/01_horizontal_couleur.svg"
            alt={societeContent.headerLogoAlt}
            width={172}
            height={56}
            priority
            className="h-10 w-auto"
          />
        </Link>

        <nav
          aria-label={societeContent.navigationLabel}
          className="hidden items-center gap-1 lg:flex"
        >
          {societeContent.navigation.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`inline-flex min-h-11 items-center border-b-2 px-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue ${
                  isActive
                    ? "border-brand-blue text-brand-blue"
                    : "border-transparent text-brand-navy hover:border-brand-cyan hover:text-brand-blue"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            className="motion-interactive ml-3 inline-flex min-h-11 items-center justify-center rounded-md bg-brand-blue px-4 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan"
          >
            {societeContent.contactAction}
          </Link>
        </nav>

        <div className="lg:hidden">
          <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label={societeContent.openMenuLabel}
                className="motion-interactive inline-flex size-11 items-center justify-center rounded-md text-brand-navy hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
              >
                <MenuIcon aria-hidden="true" className="size-6" />
              </button>
            </SheetTrigger>
            <SheetContent side="right">
              <SheetTitle className="sr-only">
                {societeContent.mobileMenuTitle}
              </SheetTitle>
              <SheetDescription className="sr-only">
                {societeContent.mobileMenuDescription}
              </SheetDescription>
              <nav
                aria-label={societeContent.navigationLabel}
                className="flex flex-col gap-2 pt-12"
              >
                {societeContent.navigation.map((item) => {
                  const isActive = pathname === item.href;

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      onClick={() => setIsMenuOpen(false)}
                      className={`flex min-h-12 items-center rounded-md px-4 text-base font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue ${
                        isActive
                          ? "bg-blue-50 text-brand-blue"
                          : "text-brand-navy hover:bg-slate-100"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
                <Link
                  href="/contact"
                  onClick={() => setIsMenuOpen(false)}
                  className="motion-interactive mt-2 inline-flex min-h-12 items-center justify-center rounded-md bg-brand-blue px-4 text-base font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
                >
                  {societeContent.contactAction}
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
