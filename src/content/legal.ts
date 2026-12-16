// Ce fichier rassemble les rubriques légales et les informations fournies.
// Les champs inconnus restent vides pour éviter toute mention juridique inventée.

/**
 * Structure des mentions légales, avec les coordonnées fournies par environnement.
 */
export const legalContent = {
  sections: [
    {
      id: "publisher",
      title: "Éditeur",
      fields: [
        { label: "Nom", value: "Tantale Corp" },
        {
          label: "Activité",
          value: "Entreprise de services informatiques basée à Lomé (Togo).",
        },
        // TODO: à renseigner avant la mise en ligne.
        { label: "Forme juridique", value: "" },
        // TODO: à renseigner avant la mise en ligne.
        { label: "Numéro d'immatriculation", value: "" },
      ],
    },
    {
      id: "registered-office",
      title: "Siège",
      fields: [
        {
          label: "Adresse",
          value: process.env.NEXT_PUBLIC_ADDRESS?.trim() ?? "",
        },
      ],
    },
    {
      id: "contact",
      title: "Contact",
      fields: [
        {
          label: "Téléphone",
          value: process.env.NEXT_PUBLIC_PHONE?.trim() ?? "",
        },
        {
          label: "E-mail",
          value: process.env.NEXT_PUBLIC_EMAIL?.trim() ?? "",
        },
      ],
    },
    {
      id: "publication-director",
      title: "Directeur de la publication",
      fields: [
        // TODO: à renseigner avant la mise en ligne.
        { label: "Nom", value: "" },
      ],
    },
    {
      id: "hosting",
      title: "Hébergeur",
      fields: [
        // TODO: à renseigner avant la mise en ligne.
        { label: "Nom", value: "" },
        // TODO: à renseigner avant la mise en ligne.
        { label: "Adresse", value: "" },
      ],
    },
    {
      id: "intellectual-property",
      title: "Propriété intellectuelle",
      fields: [
        // TODO: renseigner les informations applicables avant la mise en ligne.
        { label: "", value: "" },
      ],
    },
    {
      id: "responsibility",
      title: "Responsabilité",
      fields: [
        // TODO: renseigner les informations applicables avant la mise en ligne.
        { label: "", value: "" },
      ],
    },
  ],
};
