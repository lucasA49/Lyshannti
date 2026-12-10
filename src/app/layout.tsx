import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { siteConfig } from "@/config/site";
import { ogImage } from "@/lib/seo";
import { getPublicSettings } from "@/lib/site-settings";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

// Slogan et description viennent des Paramètres de l'admin (repli : siteConfig).
export async function generateMetadata(): Promise<Metadata> {
  const { tagline, description } = await getPublicSettings();
  return {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} – ${tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description,
  applicationName: siteConfig.name,
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.name,
    title: siteConfig.name,
    description,
    url: "/",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    images: [ogImage.url],
  },
  icons: {
    // URL absolues : Next ne préfixe pas le basePath des icônes déclarées ici.
    // Favicon = logo Lyshannti (PNG générés depuis public/logo.svg).
    icon: [
      { url: `${siteConfig.url}/favicon-48.png`, sizes: "48x48", type: "image/png" },
      { url: `${siteConfig.url}/icon-192.png`, sizes: "192x192", type: "image/png" },
    ],
    apple: `${siteConfig.url}/apple-touch-icon.png`,
  },
  // La démo et les environnements de test ne doivent pas être indexés.
  robots: siteConfig.indexable
    ? { index: true, follow: true }
    : { index: false, follow: false },
  };
}

export const viewport: Viewport = {
  themeColor: "#211325",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
