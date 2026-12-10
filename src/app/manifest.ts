import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";
import { getPublicSettings } from "@/lib/site-settings";

// Description = celle des Paramètres de l'admin, relue au plus toutes les heures.
export const revalidate = 3600;

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const { description } = await getPublicSettings();
  return {
    name: siteConfig.name,
    short_name: siteConfig.name,
    description,
    lang: "fr",
    start_url: ".",
    display: "browser",
    background_color: "#f9f1ef",
    theme_color: "#211325",
    icons: [
      { src: "icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
