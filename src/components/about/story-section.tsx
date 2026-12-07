import Image from "next/image"

import { Container } from "@/components/layout/container"
import { SectionTitle } from "@/components/layout/section-title"

import portrait from "@/assets/images/portrait-mon-histoire.webp"

function StorySection() {
  return (
    <section aria-labelledby="story-title" className="py-14 sm:py-16">
      <Container>
        <SectionTitle id="story-title" title="Mon histoire" />
        <div className="mt-10 grid items-center gap-8 md:grid-cols-2 lg:gap-14">
          {/* Photo en portrait : largeur limitée pour ne pas dominer le texte. */}
          <div className="relative mx-auto aspect-4/5 w-full max-w-sm overflow-hidden rounded-3xl border border-gold/30 shadow-md shadow-plum/10 md:max-w-md">
            <Image
              src={portrait}
              alt="Portrait de la fondatrice de Lyshannti, le regard levé vers la lumière"
              fill
              sizes="(min-width: 768px) 448px, (min-width: 640px) 384px, 100vw"
              placeholder="blur"
              className="object-cover object-[50%_35%]"
            />
          </div>
          <p className="text-lg leading-relaxed text-plum/85">
            Je ne suis pas arrivée ici par hasard. <br />

J’ai beaucoup traversé, beaucoup déconstruit, beaucoup ressenti… et surtout, <br /> j’ai appris à revenir à moi.

Et quelque part, <br /> au milieu de tout ce que j’ai vécu, j’ai fini par me retrouver. <br />

C’est avec beaucoup d’amour et énormément d’humilité que j’ai choisi d’accompagner à mon tour. 🤍 <br />

Si tu es arrivé(e) jusqu’ici, peut-être que ton propre chemin avait quelque chose à te montrer. ✨
<br />
Bienvenue dans mon univers. 🌟
          </p>
        </div>
      </Container>
    </section>
  )
}

export { StorySection }
