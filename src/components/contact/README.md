# `contact/`

Le circuit de contact relie les coordonnées publiques disponibles par des tracés SVG.
Les valeurs sont préparées côté serveur, les liens restent de vraies ancres et les
particules utilisent uniquement des translations et l’opacité. `FormulaireContact`
gère la validation React Hook Form, le widget Turnstile et l’état de l’action serveur ;
les textes et erreurs proviennent de `src/content/contact-form.ts`.
