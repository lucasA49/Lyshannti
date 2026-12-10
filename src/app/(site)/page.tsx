import type { Metadata } from "next";

import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { siteConfig } from "@/config/site";
import { getPublicSettings } from "@/lib/site-settings";
import { ApproachSection } from "@/components/home/approach-section";
import { ContactCta } from "@/components/home/contact-cta";
import { Hero } from "@/components/home/hero";
import { LatestPosts } from "@/components/home/latest-posts";
import { ServicesSection } from "@/components/home/services-section";
import { ValuesBar } from "@/components/home/values-bar";

// Régénérée au plus toutes les 5 minutes : les articles programmés y apparaissent
// sans republication (et immédiatement après chaque action dans l'admin).
export const revalidate = 300;

// Description = celle des Paramètres de l'admin (repli : siteConfig).
export async function generateMetadata(): Promise<Metadata> {
  const { description } = await getPublicSettings();
  return pageMetadata({ description, path: "/" });
}

// Identité du site pour les moteurs de recherche. Adresse, téléphone et horaires
// (LocalBusiness) seront ajoutés quand les vraies coordonnées seront connues.
function structuredData({
  tagline,
  description,
}: {
  tagline: string;
  description: string;
}) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: `${siteConfig.url}/`,
        name: siteConfig.name,
        description,
        inLanguage: "fr-FR",
        publisher: { "@id": `${siteConfig.url}/#organization` },
      },
      {
        "@type": "Organization",
        "@id": `${siteConfig.url}/#organization`,
        name: siteConfig.name,
        url: `${siteConfig.url}/`,
        logo: `${siteConfig.url}/icon-512.png`,
        slogan: tagline,
      },
    ],
  };
}

export default async function HomePage() {
  const settings = await getPublicSettings();
  return (
    <main id="contenu" className="flex-1">
      <JsonLd data={structuredData(settings)} />
      <Hero />
      <ValuesBar />
      <ServicesSection />
      <ApproachSection />
      <LatestPosts />
      <ContactCta />
    </main>
  );
}
