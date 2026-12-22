import Link from "next/link";
import type { Metadata } from "next";
import Breadcrumbs from "../../components/site/Breadcrumbs";
import CtaBand from "../../components/site/CtaBand";
import JsonLd from "../../components/site/JsonLd";
import { services } from "../../lib/services";
import { breadcrumbJsonLd, buildMetadata, organizationJsonLd } from "../../lib/seo";
import { MALT_URL, SITE_EMAIL, SITE_PHONE, SITE_PHONE_HREF } from "../../lib/site";

const PATH = "/a-propos";

export const metadata: Metadata = buildMetadata({
  title: "Acquiz : qui sommes-nous ? | Acquiz Agency",
  description:
    "Acquiz Agency (Acquiz) est une agence de publicité en ligne fondée par Amin Da Silva : Meta Ads, Google Ads, TikTok Ads et landing pages, partout en France.",
  path: PATH,
});

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-3xl px-6 py-10 sm:py-14">
      <JsonLd data={organizationJsonLd} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Accueil", path: "/" },
          { name: "À propos", path: PATH },
        ])}
      />
      <Breadcrumbs items={[{ name: "Accueil", path: "/" }, { name: "À propos" }]} />

      <h1 className="mt-6 font-display text-3xl font-bold leading-tight text-charcoal sm:text-4xl">
        À propos d&apos;Acquiz, l&apos;agence de publicité en ligne
      </h1>

      <div className="mt-6 space-y-5 font-body text-lg leading-relaxed text-charcoal/80">
        <p>
          <strong className="font-semibold text-charcoal">Acquiz Agency</strong>, souvent appelée
          simplement <strong className="font-semibold text-charcoal">Acquiz</strong>, est une agence
          d&apos;acquisition spécialisée en publicité en ligne et en landing pages. Elle est dirigée par
          Amin Da Silva, expert en acquisition digitale, et accompagne des entreprises partout en France.
        </p>
        <p>
          Notre métier : transformer un budget publicitaire en contacts qualifiés et en ventes. Nous
          avons accompagné plus de 30 clients, et nous pilotons les campagnes avec un objectif chiffré,
          calculé à partir de votre rentabilité.
        </p>

        <h2 className="pt-4 font-display text-2xl font-semibold text-charcoal">Ce que fait Acquiz</h2>
        <ul className="space-y-2">
          {services.map((s) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}`} className="underline underline-offset-4 hover:text-charcoal">
                {s.name}
              </Link>
            </li>
          ))}
        </ul>

        <h2 className="pt-4 font-display text-2xl font-semibold text-charcoal">Notre façon de travailler</h2>
        <p>
          Un interlocuteur direct, un tracking vérifié avant de dépenser, des créas testées en continu et
          un reporting clair. Pour commencer, nous proposons un{" "}
          <Link href="/audit-gratuit" className="underline underline-offset-4 hover:text-charcoal">
            audit gratuit et sans engagement
          </Link>
          .
        </p>

        <h2 className="pt-4 font-display text-2xl font-semibold text-charcoal">Informations sur l&apos;entreprise</h2>
        <ul className="space-y-1 text-base">
          <li>Nom commercial : Acquiz Agency (Acquiz)</li>
          <li>Entrepreneur individuel : Amin Da Silva</li>
          <li>SIRET : 944 620 897 00016</li>
          <li>Siège : 93010 Bondy, France</li>
          <li>Site officiel : acquiz.fr</li>
          <li>
            Contact :{" "}
            <a href={`mailto:${SITE_EMAIL}`} className="underline underline-offset-4">{SITE_EMAIL}</a>
            {" · "}
            <a href={SITE_PHONE_HREF} className="underline underline-offset-4">{SITE_PHONE}</a>
          </li>
          <li>
            <a href={MALT_URL} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
              Profil Malt
            </a>
          </li>
        </ul>
      </div>

      <div className="mt-12">
        <CtaBand />
      </div>
    </article>
  );
}
