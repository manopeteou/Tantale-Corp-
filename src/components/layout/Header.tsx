// Ce composant fournit l’en-tête fixe et les navigations du site.
// L’interactivité client se limite à l’état actif et au menu mobile accessible.
"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MenuIcon } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/Button";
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
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const updateScrollState = (): void => {
      setIsScrolled(window.scrollY > 16);
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateScrollState);
    };
  }, []);

  return (
    <header
      data-scrolled={isScrolled ? "true" : "false"}
      className={`site-header sticky top-0 z-40 ${
        isScrolled ? "site-header--scrolled" : ""
      }`}
    >
      <div className="site-header-inner mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label={societeContent.headerLogoAlt}
          className="site-header-logo shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-blue"
        >
          <Image
            src="/logos/01_horizontal_couleur.svg"
            alt={societeContent.headerLogoAlt}
            width={172}
            height={56}
            priority
            className="h-12 w-auto"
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
                className={`navigation-circuit-link inline-flex min-h-11 items-center px-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue ${
                  isActive
                    ? "text-brand-blue"
                    : "text-brand-navy hover:text-brand-blue"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Button href="/contact" size="compact" className="ml-3">
            {societeContent.contactAction}
          </Button>
        </nav>

        <div className="lg:hidden">
          <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label={societeContent.openMenuLabel}
                className="glass-button glass-button--secondary glass-button--icon"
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
                      className={`navigation-circuit-link flex min-h-12 items-center rounded-md px-4 text-base font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue ${
                        isActive
                          ? "bg-blue-50 text-brand-blue"
                          : "text-brand-navy hover:bg-slate-100"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
                <Button
                  href="/contact"
                  size="compact"
                  onClick={() => setIsMenuOpen(false)}
                  className="mt-2"
                >
                  {societeContent.contactAction}
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
