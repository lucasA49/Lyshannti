// Paramètres affichés sur le site public (coordonnées, réseaux, slogan).
// Table settings (modifiable dans /admin/parametres) si la base est disponible ;
// sinon valeurs de siteConfig. Serveur uniquement.

import { cache } from "react"

import { siteConfig } from "@/config/site"

export type PublicSettings = {
  tagline: string
  description: string
  phone: string
  email: string
  city: string
  hours: string
  instagram: string
  facebook: string
  linkedin: string
}

const defaults: PublicSettings = {
  tagline: siteConfig.tagline,
  description: siteConfig.description,
  phone: siteConfig.contact.phone,
  email: siteConfig.contact.email,
  city: siteConfig.contact.city,
  hours: siteConfig.contact.hours.short,
  instagram: siteConfig.socials.instagram,
  facebook: siteConfig.socials.facebook,
  linkedin: siteConfig.socials.linkedin,
}

// cache() : une seule lecture en base par requête, même si les métadonnées,
// l'accueil et le pied de page appellent tous cette fonction.
export const getPublicSettings = cache(async (): Promise<PublicSettings> => {
  if (!process.env.DATABASE_URL) return defaults
  const { db } = await import("@/lib/db")
  // Le pied de page et l'en-tête de CHAQUE page lisent ces paramètres : une base
  // momentanément injoignable (quota de connexions Hostinger, coupure…) ne doit pas
  // faire planter tout le site. On affiche alors les valeurs par défaut.
  let row
  try {
    row = await db.setting.findUnique({ where: { id: 1 } })
  } catch (error) {
    // Avertissement (pas console.error) : la page fonctionne, ce n'est pas un plantage.
    const reason = error instanceof Error ? error.message.split("\n").filter(Boolean).at(-1) : String(error)
    console.warn(`[site-settings] Base injoignable, valeurs par défaut utilisées (${reason?.trim()})`)
    return defaults
  }
  if (!row) return defaults
  return {
    // Slogan et description servent aux titres et au référencement : vides, on garde ceux du code.
    tagline: row.tagline || defaults.tagline,
    description: row.description || defaults.description,
    phone: row.phone,
    email: row.email,
    city: row.city,
    hours: row.hours,
    instagram: row.instagramUrl,
    facebook: row.facebookUrl,
    linkedin: row.linkedinUrl,
  }
})
