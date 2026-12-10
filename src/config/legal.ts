// Informations légales de l'éditeur du site (mentions légales, confidentialité).
// Source : Annuaire des entreprises (INSEE / INPI), consulté le 10/12/2026.
// ⚠️ Un champ vide s'affiche « à compléter » sur le site.
// Téléphone et e-mail viennent des Paramètres de l'admin.

export const legalConfig = {
  company: {
    name: "SHANTI",
    form: "Société à responsabilité limitée (SARL)",
    capital: "2 000 €",
    siren: "830 318 846",
    siret: "830 318 846 00011",
    address: "16 rue de Livet, 49300 Cholet",
  },
  /** Gérant(e) de la société, directeur ou directrice de la publication. */
  publicationDirector: "",
  /** Médiateur de la consommation : nom et site internet. */
  mediator: { name: "", url: "" },
  /** Date de la dernière mise à jour des pages légales. */
  updatedAt: "10 décembre 2026",
} as const

// Hébergeur du site et de la base de données.
export const hostConfig = {
  name: "Hostinger International Ltd.",
  address: "61 Lordou Vironos Street, 6023 Larnaca, Chypre",
  url: "https://www.hostinger.fr",
} as const
