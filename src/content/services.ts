// Prestations mises en avant sur l'accueil.
// `imageAlt` décrit la photo (ou la photo attendue tant que `image` est absent).
import type { StaticImageData } from "next/image"

import accompagnementImage from "@/assets/images/prestation-accompagnement.webp"
import guidanceImage from "@/assets/images/prestation-guidance.webp"
import soinImage from "@/assets/images/prestation-soin.webp"

export type Service = {
  slug: string
  title: string
  excerpt: string
  image?: StaticImageData
  /** Cadrage de la photo dans la carte (object-position). */
  imagePosition?: string
  imageAlt: string
}

export const services: Service[] = [
  {
    slug: "soin-mediumnique",
    title: "Soin énergétique et médiumnique",
    excerpt:
      "Un espace de reconnexion à soi, où l’on vient libérer, réharmoniser et accueillir plus de clarté pour avancer avec légèreté et authenticité.",
    image: soinImage,
    imagePosition: "50% 45%",
    imageAlt: "Table de soin avec serviette roulée et fleur de frangipanier, lampe de sel et bougies allumées",
  },
  {
    slug: "soin-guidance",
    title: "Guidance",
    excerpt:
      "Accueillir les messages, mettre en lumière ce qui a besoin de l’être, recevoir des clés de compréhension et se laisser guider vers ce qui résonne profondément en soi.",
    image: guidanceImage,
    imagePosition: "50% 72%",
    imageAlt: "Cartes fleuries, bougie, lavande et quartz rose posés sur un plaid au coucher du soleil",
  },
  {
    slug: "accompagnement-personnalise",
    title: "Accompagnement personnalisé",
    excerpt: "Vous accueillir pleinement, dans ce que vous êtes et ce que vous traversez, être à l’écoute de vos besoins et vous accompagner avec douceur sur votre propre chemin.",
    image: accompagnementImage,
    imagePosition: "50% 60%",
    imageAlt: "Rivière serpentant entre les roseaux vers un lac entouré de collines boisées",
  },
]
