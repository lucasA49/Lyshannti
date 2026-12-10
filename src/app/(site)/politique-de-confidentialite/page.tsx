import type { Metadata } from "next";
import Link from "next/link";

import { pageMetadata } from "@/lib/seo";
import { getPublicSettings } from "@/lib/site-settings";
import { CONTACT_RETENTION_MONTHS } from "@/lib/admin/contacts";
import { siteConfig } from "@/config/site";
import { hostConfig, legalConfig } from "@/config/legal";
import { PageHero } from "@/components/layout/page-hero";
import { LegalContent, LegalList, LegalSection } from "@/components/legal/legal-content";

export const metadata: Metadata = pageMetadata({
  title: "Politique de confidentialité",
  description: "Comment vos données personnelles sont collectées, utilisées et protégées sur le site Lyshannti.",
  path: "/politique-de-confidentialite",
});

export default async function PrivacyPolicyPage() {
  const { email } = await getPublicSettings();
  const mail = email ? <a href={`mailto:${email}`}>{email}</a> : <Link href="/contact">le formulaire de contact</Link>;

  return (
    <main id="contenu" className="flex-1">
      <PageHero
        title="Politique de confidentialité"
        description="Comment vos données personnelles sont collectées, utilisées et protégées."
      />
      <LegalContent updatedAt={legalConfig.updatedAt}>
        <p>
          {siteConfig.name} attache une grande importance à la protection de vos données
          personnelles. Cette page explique quelles données sont collectées sur ce site, pourquoi,
          combien de temps elles sont conservées et comment exercer vos droits, conformément au
          Règlement général sur la protection des données (RGPD) et à la loi Informatique et
          Libertés.
        </p>

        <LegalSection title="Responsable du traitement">
          <p>
            La société {legalConfig.company.name} ({legalConfig.company.form}, SIREN{" "}
            {legalConfig.company.siren}), qui exploite le site {siteConfig.name}, dont le siège est
            situé {legalConfig.company.address}. Contact : {mail}.
          </p>
        </LegalSection>

        <LegalSection title="Données collectées">
          <p>Ce site ne collecte des données vous concernant que lorsque vous remplissez le formulaire de contact :</p>
          <LegalList>
            <li>votre nom et votre adresse e-mail (obligatoires) ;</li>
            <li>votre numéro de téléphone (facultatif) ;</li>
            <li>le sujet et le contenu de votre message.</li>
          </LegalList>
          <p>
            Aucune donnée n’est collectée à votre insu : pas d’outil de mesure d’audience, pas de
            publicité, pas de profilage. Votre adresse IP est utilisée de façon temporaire, sans être
            enregistrée, pour limiter les envois abusifs du formulaire. Comme tout site internet,
            l’hébergeur conserve des journaux techniques de connexion pour la sécurité du service.
          </p>
          <p>
            Merci de ne pas indiquer dans votre message d’informations sensibles (santé notamment)
            au-delà de ce qui est utile à votre demande.
          </p>
        </LegalSection>

        <LegalSection title="Finalités et base légale">
          <p>
            Vos données servent uniquement à répondre à votre demande et, le cas échéant, à organiser
            un rendez-vous ou une prestation. Ce traitement repose sur des mesures précontractuelles
            prises à votre demande et sur l’intérêt légitime de {siteConfig.name} à répondre aux
            messages qu’elle reçoit (article 6 du RGPD). Elles ne sont jamais vendues, louées ni
            utilisées à des fins publicitaires.
          </p>
        </LegalSection>

        <LegalSection title="Durée de conservation">
          <p>
            Les demandes envoyées par le formulaire sont supprimées automatiquement{" "}
            {CONTACT_RETENTION_MONTHS} mois après leur envoi. Si une relation de prestation s’ensuit,
            les informations nécessaires sont conservées le temps de celle-ci, puis selon les durées
            imposées par la loi (obligations comptables notamment).
          </p>
        </LegalSection>

        <LegalSection title="Destinataires et sous-traitants">
          <p>
            Seule {siteConfig.name} a accès à vos messages. Pour faire fonctionner le site, elle fait
            appel à des prestataires techniques qui traitent les données pour son compte uniquement :
          </p>
          <LegalList>
            <li>
              {hostConfig.name} (Chypre, Union européenne) : hébergement du site et de la base de
              données ;
            </li>
            <li>
              Resend (Resend, Inc., États-Unis) : envoi de l’e-mail qui notifie {siteConfig.name}{" "}
              d’une nouvelle demande. Ce transfert hors de l’Union européenne est encadré par les
              clauses contractuelles types de la Commission européenne.
            </li>
          </LegalList>
        </LegalSection>

        <LegalSection title="Sécurité">
          <p>
            Le site est servi exclusivement en HTTPS. L’accès à l’administration est protégé par mot
            de passe chiffré et limité dans le nombre de tentatives. Les données sont stockées sur
            des serveurs sécurisés de l’hébergeur.
          </p>
        </LegalSection>

        <LegalSection title="Vos droits">
          <p>Vous disposez à tout moment des droits suivants sur vos données :</p>
          <LegalList>
            <li>droit d’accès et de rectification ;</li>
            <li>droit à l’effacement ;</li>
            <li>droit d’opposition et droit à la limitation du traitement ;</li>
            <li>droit à la portabilité ;</li>
            <li>droit de définir des directives relatives au sort de vos données après votre décès.</li>
          </LegalList>
          <p>
            Pour les exercer, écrivez à {mail}. Une réponse vous sera apportée dans un délai d’un mois.
            Si vous estimez, après nous avoir contactés, que vos droits ne sont pas respectés, vous
            pouvez adresser une réclamation à la CNIL (
            <a href="https://www.cnil.fr/fr/plaintes" rel="noopener noreferrer" target="_blank">
              cnil.fr
            </a>
            ).
          </p>
        </LegalSection>

        <LegalSection title="Cookies">
          <p>
            Ce site ne dépose aucun cookie de mesure d’audience ni de publicité. Le détail est sur la
            page <Link href="/cookies">Cookies</Link>.
          </p>
        </LegalSection>
      </LegalContent>
    </main>
  );
}
