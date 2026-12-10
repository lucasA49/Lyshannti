import type { Metadata } from "next";

import { pageMetadata } from "@/lib/seo";

import { QuoteBanner } from "@/components/about/quote-banner";
import { StorySection } from "@/components/about/story-section";
import { ValuesSection } from "@/components/about/values-section";
import { SplitHero } from "@/components/layout/split-hero";
import heroImage from "@/assets/images/a-propos-hero.webp";

const description =
  "Un univers guidé par l’écoute, l’amour et l’envie profonde d’accompagner chacun sur son chemin.";

export const metadata: Metadata = pageMetadata({
  title: "À propos",
  description,
  path: "/a-propos",
});

export default function AboutPage() {
  return (
    <main id="contenu" className="flex-1 bg-linear-to-b from-blush/40 to-blush/60">
      <SplitHero
        id="about-title"
        eyebrow="À propos"
        title={
          <>
            Découvrir l&apos;univers{" "}
            <br className="hidden sm:block" />
            de Lyshannti
          </>
        }
        description={description}
        image={heroImage}
        imageLabel="Portrait de Lyshannti, souriante, en robe de dentelle turquoise et chapeau assorti"
        imagePositionClassName="object-[50%_22%] lg:object-[50%_20%]"
      />
      <StorySection />
      <ValuesSection />
      <QuoteBanner />
    </main>
  );
}
