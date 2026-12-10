import type { Metadata } from "next";
import Link from "next/link";

import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { legalConfig } from "@/config/legal";
import { PageHero } from "@/components/layout/page-hero";
import { LegalContent, LegalList, LegalSection } from "@/components/legal/legal-content";

export const metadata: Metadata = pageMetadata({
  title: "Cookies",
  description: "Le site Lyshannti ne dépose aucun cookie de suivi : explications et gestion des cookies.",
  path: "/cookies",
});

// Ce texte décrit l'état réel du site : aucun cookie côté visiteurs, seulement
// ceux de l'administration. À revoir si un outil d'analytics ou une vidéo
// intégrée est ajouté (bandeau de consentement alors obligatoire).
export default function CookiesPage() {
  return (
    <main id="contenu" className="flex-1">
      <PageHero
        title="Cookies"
        description="Les cookies utilisés sur ce site et la manière de les gérer."
      />
      <LegalContent updatedAt={legalConfig.updatedAt}>
        <LegalSection title="Qu’est-ce qu’un cookie ?">
          <p>
            Un cookie est un petit fichier texte déposé sur votre appareil lorsque vous consultez un
            site. Il permet par exemple de garder une session ouverte ou de mesurer la fréquentation.
          </p>
        </LegalSection>

        <LegalSection title="Aucun cookie de suivi sur ce site">
          <p>
            La navigation sur le site de {siteConfig.name} ne dépose aucun cookie : ni mesure
            d’audience, ni publicité, ni réseau social. Les polices d’écriture et la carte sont
            hébergées directement sur le site, sans appel à un service tiers. C’est pourquoi aucun
            bandeau de consentement ne vous est demandé.
          </p>
        </LegalSection>

        <LegalSection title="Cookies de l’espace d’administration">
          <p>
            Seul l’espace réservé à la gestion du site utilise des cookies, strictement nécessaires à
            son fonctionnement et exemptés de consentement :
          </p>
          <LegalList>
            <li>un cookie de session sécurisé, qui garde l’administratrice connectée (8 heures, ou 7 jours avec « Se souvenir de moi ») ;</li>
            <li>un cookie de sécurité contre la falsification des formulaires de connexion ;</li>
            <li>un cookie qui retient la page à afficher après la connexion ;</li>
            <li>un cookie qui mémorise l’ouverture du menu latéral de l’administration.</li>
          </LegalList>
          <p>Ces cookies ne concernent pas les visiteurs du site.</p>
        </LegalSection>

        <LegalSection title="Gérer les cookies">
          <p>
            Vous pouvez à tout moment consulter et supprimer les cookies depuis les réglages de votre
            navigateur (rubrique « Confidentialité » ou « Cookies »). La CNIL explique comment faire
            sur{" "}
            <a href="https://www.cnil.fr/fr/cookies-les-outils-pour-les-maitriser" rel="noopener noreferrer" target="_blank">
              cnil.fr
            </a>
            .
          </p>
          <p>
            Pour en savoir plus sur vos données, consultez la{" "}
            <Link href="/politique-de-confidentialite">politique de confidentialité</Link>.
          </p>
        </LegalSection>
      </LegalContent>
    </main>
  );
}
