import Image from "next/image";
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
  title: "Notre histoire | Acquiz Agency",
  description:
    "Deux ans de paid media en agence, puis Acquiz Agency : Amin DA SILVA pilote en direct vos campagnes, vos créas et vos landing pages, partout en France.",
  path: PATH,
});

const facts = [
  { value: "2 ans", label: "en agence comme consultant paid media" },
  { value: "+30", label: "clients accompagnés" },
  { value: "+1 M€", label: "dépensés en publicité" },
];

const commitments = [
  {
    title: "Implication",
    text: "Je pilote moi-même vos campagnes. La personne à qui vous parlez est celle qui travaille sur votre compte.",
  },
  {
    title: "Méthodes à jour",
    text: "Les régies changent vite. Les réglages d'hier ne sont pas une méthode pour aujourd'hui.",
  },
  {
    title: "Franc-parler",
    text: "Je vous dis ce qui ne marche pas, pas seulement ce qui marche.",
  },
  {
    title: "Clarté",
    text: "Un suivi vérifié avant de dépenser et un reporting que vous comprenez.",
  },
];

const eyebrow = "font-body text-sm font-semibold uppercase tracking-wider text-charcoal/50";
const title = "mt-3 font-display text-2xl font-semibold text-charcoal sm:text-3xl";
const text = "mt-4 font-body text-lg leading-relaxed text-charcoal/80";

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-5xl px-6 py-10 sm:py-14">
      <JsonLd data={organizationJsonLd} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Accueil", path: "/" },
          { name: "À propos", path: PATH },
        ])}
      />
      <Breadcrumbs items={[{ name: "Accueil", path: "/" }, { name: "À propos" }]} />

      {/* Accroche */}
      <div className="mt-8 grid items-center gap-10 md:grid-cols-[1.2fr_1fr]">
        <div>
          <p className={eyebrow}>Notre histoire</p>
          <h1 className="mt-3 font-display text-4xl font-bold leading-tight text-charcoal sm:text-5xl">
            Une agence qui s&apos;implique vraiment dans vos campagnes.
          </h1>
          <p className={text}>
            Acquiz Agency est née d&apos;une conviction simple : votre budget publicitaire mérite quelqu&apos;un
            qui le suit de près, avec des méthodes actuelles et des explications claires.
          </p>
        </div>
        <figure>
          <Image
            src="/amin-da-silva-portrait.jpg"
            alt="Amin DA SILVA, à la tête d'Acquiz Agency"
            width={800}
            height={1000}
            priority
            sizes="(max-width: 768px) 100vw, 420px"
            className="h-auto w-full rounded-3xl border border-charcoal/10"
          />
          <figcaption className="mt-3 text-center font-body text-sm text-charcoal/60">
            Amin DA SILVA, Acquiz Agency
          </figcaption>
        </figure>
      </div>

      <div className="mx-auto max-w-3xl">
        {/* Parcours */}
        <section className="mt-20">
          <p className={eyebrow}>Le parcours</p>
          <h2 className={title}>Deux ans en agence, puis à mon compte.</h2>
          <p className={text}>
            J&apos;ai été consultant paid media en agence pendant deux ans avant de me lancer à mon compte.
            J&apos;ai aussi travaillé avec des boutiques e-commerce, où j&apos;ai appris à gérer des budgets et des
            objectifs très différents.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-3">
            {facts.map((f) => (
              <li key={f.label} className="rounded-3xl border border-charcoal/10 bg-white/60 p-6">
                <p className="font-display text-3xl font-bold text-charcoal">{f.value}</p>
                <p className="mt-1 font-body text-sm text-charcoal/65">{f.label}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Déclic */}
        <section className="mt-20">
          <p className={eyebrow}>Le déclic</p>
          <h2 className={title}>Trop d&apos;agences tournent encore à l&apos;ancienne.</h2>
          <p className={text}>
            Des méthodes dépassées, des clients facturés chaque mois et peu d&apos;implication derrière. C&apos;est
            en voyant cela que j&apos;ai voulu faire autrement : une structure où votre compte n&apos;est pas un
            dossier parmi d&apos;autres.
          </p>
        </section>

        {/* Constat, méthode, aujourd'hui */}
        <section className="mt-20">
          <p className={eyebrow}>01. Le constat</p>
          <h2 className={title}>Vous avez peut-être déjà essayé.</h2>
          <p className={text}>
            Ceux qui me contactent ont souvent lancé leurs publicités eux-mêmes sans obtenir de résultats,
            ou sortent d&apos;une collaboration avec un prestataire qui faisait mal son travail. Les premiers
            audits révèlent parfois des réglages absurdes, qui coûtent cher depuis des mois.
          </p>
        </section>

        <section className="mt-14">
          <p className={eyebrow}>02. La méthode</p>
          <h2 className={title}>Un seul interlocuteur, de la publicité à la page.</h2>
          <p className={text}>
            Je pilote moi-même les campagnes et je m&apos;occupe aussi des créas et des landing pages. Pour les
            créas, il m&apos;arrive de travailler avec un designer. L&apos;annonce, le visuel et la page sont ainsi
            pensés ensemble.
          </p>
        </section>

        <section className="mt-14">
          <p className={eyebrow}>03. Aujourd&apos;hui</p>
          <h2 className={title}>La publicité en ligne, et la page qui convertit.</h2>
          <ul className="mt-6 flex flex-wrap gap-3">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="inline-block rounded-full border border-charcoal/15 px-4 py-2 font-body text-sm text-charcoal hover:border-charcoal/40"
                >
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <blockquote className="mt-20 rounded-3xl bg-charcoal px-8 py-12 text-center text-cream">
          <p className="font-display text-2xl font-semibold leading-snug sm:text-3xl">
            « Un budget publicitaire, ça se pilote. Ça ne se laisse pas tourner tout seul. »
          </p>
          <footer className="mt-5 font-body text-sm text-cream/60">Amin DA SILVA, Acquiz Agency</footer>
        </blockquote>

        {/* Engagements */}
        <section className="mt-20">
          <p className={eyebrow}>Mes engagements</p>
          <h2 className={title}>Ce sur quoi je ne transige pas.</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {commitments.map((c, i) => (
              <li key={c.title} className="rounded-3xl border border-charcoal/10 bg-white/60 p-6">
                <p className="font-display text-sm font-semibold text-charcoal/40">0{i + 1}</p>
                <h3 className="mt-2 font-display text-xl font-semibold text-charcoal">{c.title}</h3>
                <p className="mt-2 font-body text-charcoal/70">{c.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-20">
          <CtaBand />
        </div>

        <section className="mt-16 border-t border-charcoal/10 pt-10 font-body text-charcoal/70">
          <h2 className="font-display text-lg font-semibold text-charcoal">Informations sur l&apos;entreprise</h2>
          <ul className="mt-3 space-y-1">
            <li>Nom commercial : Acquiz Agency</li>
            <li>Entrepreneur individuel : Amin DA SILVA</li>
            <li>SIRET : 944 620 897 00016</li>
            <li>Siège : 93010 Bondy, France</li>
            <li>Site officiel : acquiz.fr</li>
            <li>
              Contact :{" "}
              <a href={`mailto:${SITE_EMAIL}`} className="underline underline-offset-4">
                {SITE_EMAIL}
              </a>
              {" · "}
              <a href={SITE_PHONE_HREF} className="underline underline-offset-4">
                {SITE_PHONE}
              </a>
            </li>
            <li>
              <a href={MALT_URL} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                Profil Malt
              </a>
            </li>
          </ul>
        </section>
      </div>
    </article>
  );
}
