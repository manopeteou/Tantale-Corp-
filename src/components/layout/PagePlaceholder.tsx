// Ce composant affiche les titres et états provisoires des routes de la phase 1.
// Le contenu métier sera ajouté ultérieurement dans les fichiers de contenu.

import { societeContent } from "@/content/societe";

type PagePlaceholderProps = {
  /** Titre français de la route affiché comme titre principal. */
  title: string;
};

/**
 * Affiche uniquement le titre de route et son état provisoire.
 *
 * @param props.title Titre principal de la page.
 * @returns Le contenu minimal destiné au main partagé du layout.
 */
export function PagePlaceholder({
  title,
}: PagePlaceholderProps): React.JSX.Element {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-semibold tracking-tight text-brand-navy sm:text-4xl">
        {title}
      </h1>
      <p className="mt-4 text-base text-slate-700">
        {societeContent.comingSoon}
      </p>
    </section>
  );
}
