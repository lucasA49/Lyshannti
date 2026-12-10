import type { Metadata } from "next";
import Link from "next/link";

import { pageMetadata } from "@/lib/seo";
import { getPublicSettings } from "@/lib/site-settings";
import { siteConfig } from "@/config/site";
import { hostConfig, legalConfig } from "@/config/legal";
import { PageHero } from "@/components/layout/page-hero";
import { LegalContent, LegalList, LegalSection, ToComplete } from "@/components/legal/legal-content";

export const metadata: Metadata = pageMetadata({
  title: "Mentions légales",
  description: "Informations légales relatives au site Lyshannti : éditeur, hébergeur et propriété intellectuelle.",
  path: "/mentions-legales",
});

export default async function LegalNoticePage() {
  const { phone, email } = await getPublicSettings();
  const domain = siteConfig.url.replace(/^https?:\/\//, "");
  const { company } = legalConfig;

  return (
    <main id="contenu" className="flex-1">
      <PageHero
        title="Mentions légales"
        description="Informations légales relatives au site Lyshannti."
      />
      <LegalContent updatedAt={legalConfig.updatedAt}>
        <p>
          Conformément à l’article 6 de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans
          l’économie numérique (LCEN), voici les informations relatives à l’éditeur et à l’hébergeur
          du site {domain}.
        </p>

        <LegalSection title="Éditeur du site">
          <p>
            Le site {siteConfig.name} est édité par la société {company.name}, {company.form} au
            capital de {company.capital}.
          </p>
          <LegalList>
            <li>Siège social : {company.address}</li>
            <li>Immatriculée au Registre national des entreprises (RNE) sous le n° SIREN {company.siren}</li>
            <li>SIRET : {company.siret}</li>
            {phone && <li>Téléphone : {phone}</li>}
            {email && (
              <li>
                E-mail : <a href={`mailto:${email}`}>{email}</a>
              </li>
            )}
          </LegalList>
          <p>
            Directeur ou directrice de la publication :{" "}
            <ToComplete value={legalConfig.publicationDirector} label="nom du gérant ou de la gérante" />.
          </p>
        </LegalSection>

        <LegalSection title="Hébergement">
          <p>
            Le site et sa base de données sont hébergés par {hostConfig.name}, {hostConfig.address} (
            <a href={hostConfig.url} rel="noopener noreferrer" target="_blank">
              {hostConfig.url.replace(/^https:\/\//, "")}
            </a>
            ).
          </p>
        </LegalSection>

        <LegalSection title="Nature des prestations">
          <p>
            Les soins énergétiques et médiumniques, les guidances et les accompagnements proposés par{" "}
            {siteConfig.name} relèvent du bien-être. Ils ne constituent ni un diagnostic, ni un acte
            médical ou psychologique, et ne remplacent en aucun cas l’avis, le traitement ou le suivi
            d’un médecin ou d’un professionnel de santé. N’interrompez jamais un traitement médical
            sans l’accord de votre médecin.
          </p>
        </LegalSection>

        <LegalSection title="Propriété intellectuelle">
          <p>
            L’ensemble des contenus de ce site (textes, articles, photographies, logo, illustrations et
            mise en page) est la propriété de la société {company.name}, sauf mention contraire, et est
            protégé par le droit d’auteur. Toute reproduction, représentation ou diffusion, totale ou
            partielle, sans autorisation écrite préalable est interdite.
          </p>
          <p>
            La carte de la page Contact est dessinée à partir des données{" "}
            <a href="https://www.openstreetmap.org/copyright" rel="noopener noreferrer" target="_blank">
              © les contributeurs d’OpenStreetMap
            </a>{" "}
            (licence ODbL).
          </p>
        </LegalSection>

        <LegalSection title="Responsabilité">
          <p>
            {siteConfig.name} s’efforce de fournir des informations exactes et à jour, sans pouvoir
            en garantir l’exhaustivité. Les articles du blog sont proposés à titre informatif. Les liens
            vers d’autres sites n’engagent pas la responsabilité de {siteConfig.name} quant à leur
            contenu.
          </p>
        </LegalSection>

        <LegalSection title="Médiation de la consommation">
          <p>
            Conformément aux articles L.611-1 et suivants du Code de la consommation, en cas de litige
            non résolu à l’amiable, vous pouvez recourir gratuitement au médiateur de la consommation :{" "}
            {legalConfig.mediator.url ? (
              <a href={legalConfig.mediator.url} rel="noopener noreferrer" target="_blank">
                {legalConfig.mediator.name}
              </a>
            ) : (
              <ToComplete value={legalConfig.mediator.name} label="médiateur de la consommation" />
            )}
            .
          </p>
        </LegalSection>

        <LegalSection title="Données personnelles et cookies">
          <p>
            Le traitement de vos données est détaillé dans la{" "}
            <Link href="/politique-de-confidentialite">politique de confidentialité</Link>, et
            l’utilisation des cookies sur la page <Link href="/cookies">Cookies</Link>.
          </p>
        </LegalSection>

        <LegalSection title="Droit applicable">
          <p>Les présentes mentions légales sont régies par le droit français.</p>
        </LegalSection>
      </LegalContent>
    </main>
  );
}
