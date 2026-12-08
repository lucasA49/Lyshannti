// Prestations mises en avant sur l'accueil.
// `imageAlt` décrit la photo attendue, en attendant les vraies images.
export type Service = {
  slug: string
  title: string
  excerpt: string
  imageAlt: string
}

export const services: Service[] = [
  {
    slug: "soin-mediumnique",
    title: "Soin énergétique et médiumnique",
    excerpt:
      "Un espace de reconnexion à soi, où l’on vient libérer, réharmoniser et accueillir plus de clarté pour avancer avec légèreté et authenticité.",
    imageAlt: "Femme détendue avec un masque de soin sur le visage",
  },
  {
    slug: "soin-guidance",
    title: "Guidance",
    excerpt:
      "Accueillir les messages, mettre en lumière ce qui a besoin de l’être, recevoir des clés de compréhension et se laisser guider vers ce qui résonne profondément en soi.",
    imageAlt: "Massage relaxant du dos",
  },
  {
    slug: "accompagnement-personnalise",
    title: "Accompagnement personnalisé",
    excerpt: "Vous accueillir pleinement, dans ce que vous êtes et ce que vous traversez, être à l’écoute de vos besoins et vous accompagner avec douceur sur votre propre chemin.",
    imageAlt: "Bougie, serviettes et lys roses",
  },
]
