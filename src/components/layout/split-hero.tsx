import Image, { type StaticImageData } from "next/image"
import { cn } from "cn"

import { LotusIcon } from "@/components/brand/lotus-icon"
import { Container } from "@/components/layout/container"

// En-tête des pages intérieures : surtitre, titre (h1), description.
// Avec `image` (+ `imageLabel` pour le texte alternatif) : photo à droite bordée
// d'un arc doré (sous le texte sur mobile et tablette). Sans `image` : en-tête
// texte seul, sans cadre.
function SplitHero({
  id,
  eyebrow,
  title,
  description,
  image,
  imageLabel,
  imagePositionClassName = "object-[55%_center] lg:object-[60%_top]",
  titleClassName,
}: {
  id: string
  eyebrow: string
  title: React.ReactNode
  description: string
  image?: StaticImageData
  /** Texte alternatif de la photo (obligatoire avec `image`). */
  imageLabel?: string
  /** Cadrage de la photo (classes object-position), selon le sujet de l'image. */
  imagePositionClassName?: string
  /** Pour ajuster la taille d'un titre long. */
  titleClassName?: string
}) {
  return (
    <section
      aria-labelledby={id}
      className="relative overflow-hidden border-b border-gold/30 bg-linear-to-br from-blush/70 via-background to-blush/50"
    >
      <LotusIcon
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-6 -left-10 hidden h-40 w-64 text-gold/25 lg:block"
      />

      {/* Sur desktop, le Container n'est plus `relative` : la photo se place
          alors contre le bord droit de la section. */}
      <Container
        className={cn(
          "relative py-12 sm:py-16 lg:py-20",
          image && "grid gap-10 lg:static lg:min-h-[30rem] xl:min-h-[32rem] lg:grid-cols-2 lg:items-center"
        )}
      >
        {/* Sur desktop, le texte s'arrête avant la photo (largeur = début de la
            photo - marge gauche du Container - espace de respiration). */}
        <div
          className={cn(
            "relative min-w-0",
            image
              ? "max-w-xl lg:max-w-[calc(44vw_-_3.5rem)] xl:max-w-[calc(43vw_-_max(0rem,_50vw_-_36rem)_-_3.5rem)] 2xl:max-w-[calc(49vw_-_max(0rem,_50vw_-_36rem)_-_3.5rem)]"
              : "max-w-3xl"
          )}
        >
          <p className="text-sm font-semibold tracking-[0.2em] text-plum/80 uppercase">
            {eyebrow}
          </p>
          <h1
            id={id}
            className={cn(
              // text-balance : lignes équilibrées ; break-words : un mot très long
              // (nom de catégorie saisi dans l'admin) passe à la ligne au lieu de déborder.
              "mt-2 font-heading text-4xl leading-tight text-balance break-words font-semibold text-plum italic sm:text-5xl lg:text-[2.75rem] xl:text-[2.85rem] 2xl:text-[3.25rem]",
              titleClassName
            )}
          >
            {title}
          </h1>
          <div aria-hidden="true" className="mt-5 flex items-center gap-4">
            <span className="h-0.5 w-20 rounded-full bg-gold" />
            <span className="h-px w-32 bg-linear-to-r from-transparent via-plum/30 to-transparent" />
          </div>
          <p className="mt-5 text-lg text-plum/80">{description}</p>
        </div>

        {/* Une seule photo : carte arrondie sous le texte sur mobile et tablette ;
            sur desktop, collée à droite et ouverte par un arc doré qui descend
            en douceur du haut vers le bas (comme la maquette). */}
        {image && (
          <div className="relative aspect-4/3 overflow-hidden rounded-3xl border-2 border-gold/70 shadow-lg shadow-plum/15 sm:aspect-video lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[56%] xl:w-[57%] lg:rounded-none lg:rounded-tl-[22%_100%] lg:border-0 lg:border-l-[3px] lg:border-gold lg:shadow-none 2xl:w-[51%]">
            <Image
              src={image}
              alt={imageLabel ?? ""}
              fill
              sizes="(min-width: 1024px) 57vw, 100vw"
              placeholder="blur"
              loading="eager"
              fetchPriority="high"
              className={cn("object-cover", imagePositionClassName)}
            />
          </div>
        )}
      </Container>
    </section>
  )
}

export { SplitHero }
