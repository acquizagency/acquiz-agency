import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import Checklist from "../../components/audit/Checklist";
import { scope } from "../../components/audit/scope";
import ContactForm from "../../components/ContactForm";
import LogoBar from "../../components/LogoBar";
import Breadcrumbs from "../../components/site/Breadcrumbs";
import JsonLd from "../../components/site/JsonLd";
import { breadcrumbJsonLd, buildMetadata } from "../../lib/seo";
import { SITE_NAME, absoluteUrl } from "../../lib/site";

const PATH = "/audit-gratuit";

export const metadata: Metadata = buildMetadata({
  title: "Audit gratuit de compte publicitaire | Acquiz Agency",
  description:
    "Audit gratuit et sans engagement de vos campagnes Meta Ads et Google Ads : tracking, structure, créas et landing page. Réponse sous 24h.",
  path: PATH,
});

const figures = [
  { value: "+30", label: "clients accompagnés" },
  { value: "+1 M€", label: "dépensés en publicité" },
  { value: "24h", label: "pour un premier retour" },
  { value: "0 €", label: "sans engagement" },
];

const moments = [
  {
    title: "Vous avez testé seul",
    text: "Vous avez lancé des publicités vous-même, sans obtenir les résultats attendus.",
  },
  {
    title: "Votre prestataire ne vous convainc plus",
    text: "Vous voulez un avis extérieur avant de continuer ou de changer.",
  },
  {
    title: "Votre coût d'acquisition grimpe",
    text: "Les résultats se dégradent et personne ne sait vous dire pourquoi.",
  },
  {
    title: "Vous voulez augmenter le budget",
    text: "Mieux vaut vérifier que la structure et la mesure tiennent avant d'investir plus.",
  },
];

const stages = [
  {
    title: "Premier regard",
    text: "Vous remplissez le formulaire. Nous regardons votre site, votre offre et vos annonces visibles, puis nous vous recontactons sous 24h.",
    result: "Les premiers points à traiter et les accès à prévoir",
  },
  {
    title: "Analyse",
    text: "Avec un accès à vos comptes, nous passons en revue les huit points du périmètre.",
    result: "Un diagnostic de ce qui coûte et de ce qui rapporte",
  },
  {
    title: "Restitution",
    text: "Nous vous présentons nos constats de vive voix et répondons à vos questions.",
    result: "Des actions classées par priorité",
  },
];

const selfCheck = [
  "Votre Pixel et votre API de conversions envoient-ils bien les événements, sans doublons ?",
  "Connaissez-vous votre ROAS d'équilibre, c'est-à-dire le ROAS en dessous duquel vous perdez de l'argent ?",
  "Vos créas sont-elles renouvelées régulièrement, ou la fréquence d'affichage grimpe-t-elle ?",
  "Le message de la landing page reprend-il exactement la promesse de l'annonce ?",
  "Suivez-vous les appels et les formulaires jusqu'à la vente, pas seulement les clics ?",
];

const faq = [
  {
    q: "L'audit est-il vraiment gratuit ?",
    a: "Oui. L'audit est offert et sans engagement : vous n'avez rien à payer pour recevoir notre analyse.",
  },
  {
    q: "Dois-je déjà avoir des campagnes pour en bénéficier ?",
    a: "Non. Si vous n'avez pas encore lancé de publicité, nous analysons votre site, votre offre et votre suivi pour déterminer par quelle plateforme commencer et avec quel budget.",
  },
  {
    q: "Sous quel délai ai-je un retour ?",
    a: "Nous vous répondons sous 24h après réception de votre demande.",
  },
  {
    q: "Quelles plateformes sont couvertes ?",
    a: "Meta Ads (Facebook et Instagram), Google Ads, TikTok Ads, LinkedIn Ads, Snap Ads et ChatGPT Ads, ainsi que votre landing page.",
  },
  {
    q: "Quels accès faut-il donner ?",
    a: "Aucun pour envoyer votre demande. Pour l'analyse complète, un accès à vos comptes publicitaires et à vos outils de mesure est nécessaire.",
  },
  {
    q: "Que se passe-t-il après l'audit ?",
    a: "Vous êtes libre : appliquer les recommandations vous-même ou nous confier vos campagnes. L'audit ne vous engage à rien.",
  },
];

const eyebrow = "font-body text-sm font-semibold uppercase tracking-wider text-charcoal/50";
const title = "mt-3 font-display text-3xl font-bold text-charcoal sm:text-4xl";
const wrap = "mx-auto max-w-6xl px-6";

export default function AuditPage() {
  const crumbs = [
    { name: "Accueil", path: "/" },
    { name: "Audit gratuit", path: PATH },
  ];

  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Audit gratuit de compte publicitaire",
    serviceType: "Audit de campagnes publicitaires",
    description:
      "Audit gratuit et sans engagement des campagnes Meta Ads et Google Ads : tracking, structure, créas, landing page et indicateurs.",
    url: absoluteUrl(PATH),
    provider: { "@type": "ProfessionalService", name: SITE_NAME, url: absoluteUrl("/") },
    areaServed: { "@type": "Country", name: "France" },
    offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <article>
      <JsonLd data={serviceLd} />
      <JsonLd data={faqLd} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />

      {/* Accroche */}
      <div className={`${wrap} py-10 sm:py-14`}>
        <Breadcrumbs items={[{ name: "Accueil", path: "/" }, { name: "Audit gratuit" }]} />
        <div className="mt-10 grid items-center gap-12 lg:grid-cols-[1.25fr_1fr]">
          <div>
            <p className={eyebrow}>Audit · Meta Ads, Google Ads et plus</p>
            <h1 className="mt-3 font-display text-4xl font-bold leading-tight text-charcoal sm:text-5xl">
              Audit gratuit de votre compte publicitaire
            </h1>
            <p className="mt-6 max-w-xl font-body text-lg leading-relaxed text-charcoal/75">
              Nous passons en revue votre suivi, vos campagnes, vos créas et votre landing page, puis nous vous
              disons clairement ce qui freine vos résultats et par où commencer.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#contact"
                className="rounded-full bg-charcoal px-7 py-3.5 text-center font-body font-semibold text-cream transition-transform hover:scale-[1.03]"
              >
                Demander mon audit →
              </a>
              <a
                href="#perimetre"
                className="rounded-full border border-charcoal/20 px-7 py-3.5 text-center font-body font-semibold text-charcoal transition-colors hover:border-charcoal/50"
              >
                Voir ce qui est vérifié
              </a>
            </div>
          </div>
          <Checklist />
        </div>

        <ul className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {figures.map((f) => (
            <li key={f.label} className="rounded-3xl border border-charcoal/10 bg-white/60 p-6 text-center">
              <p className="font-display text-3xl font-bold text-charcoal">{f.value}</p>
              <p className="mt-1 font-body text-sm text-charcoal/65">{f.label}</p>
            </li>
          ))}
        </ul>
      </div>

      {/* Périmètre */}
      <section id="perimetre" className={`${wrap} scroll-mt-20 py-14`}>
        <p className={eyebrow}>Le périmètre</p>
        <h2 className={title}>Ce que nous vérifions dans vos campagnes.</h2>
        <ol className="mt-10 grid gap-x-12 md:grid-cols-2">
          {scope.map((item, i) => (
            <li key={item.title} className="flex gap-5 border-t border-charcoal/10 py-7">
              <span className="font-display text-sm font-bold text-charcoal/35">0{i + 1}</span>
              <div>
                <h3 className="font-display text-xl font-semibold text-charcoal">{item.title}</h3>
                <p className="mt-1 font-body text-charcoal/70">{item.text}</p>
                <ul className="mt-3 space-y-1.5 font-body text-sm text-charcoal/80">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-2.5">
                      <span aria-hidden="true" className="font-semibold text-charcoal">✓</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Quand */}
      <section className={`${wrap} py-14`}>
        <p className={eyebrow}>Le bon moment</p>
        <h2 className={title}>Quand demander un audit ?</h2>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {moments.map((m) => (
            <li key={m.title} className="rounded-3xl border border-charcoal/10 bg-white/60 p-6">
              <h3 className="font-display text-lg font-semibold text-charcoal">{m.title}</h3>
              <p className="mt-2 font-body text-sm leading-relaxed text-charcoal/70">{m.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Méthode */}
      <section className={`${wrap} py-14`}>
        <div className="rounded-3xl bg-charcoal px-6 py-12 text-cream sm:px-12">
          <p className="font-body text-sm font-semibold uppercase tracking-wider text-cream/50">La méthode</p>
          <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">Du premier regard au plan d&apos;action.</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {stages.map((st, i) => (
              <li key={st.title} className="flex flex-col border-t border-cream/20 pt-5">
                <p className="font-display text-sm font-bold text-cream/40">0{i + 1}</p>
                <h3 className="mt-2 font-display text-xl font-semibold">{st.title}</h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-cream/70">{st.text}</p>
                <p className="mt-auto pt-5 font-body text-sm font-semibold">→ {st.result}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Demande */}
      <ContactForm
        title="Demandez votre audit gratuit"
        subtitle="Quelques informations suffisent. Nous vous répondons sous 24h."
      />

      <LogoBar />

      {/* Qui fait l'audit */}
      <section className={`${wrap} py-16`}>
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-8 sm:flex-row">
          <Image
            src="/amin-da-silva-photo.jpg"
            alt="Amin DA SILVA, à la tête d'Acquiz Agency"
            width={500}
            height={625}
            sizes="200px"
            className="h-auto w-44 shrink-0 rounded-3xl border border-charcoal/10"
          />
          <div>
            <p className={eyebrow}>Qui fait l&apos;audit</p>
            <h2 className="mt-3 font-display text-2xl font-semibold text-charcoal">
              La personne qui pilote les campagnes.
            </h2>
            <p className="mt-3 font-body leading-relaxed text-charcoal/75">
              L&apos;audit est réalisé par Amin DA SILVA : deux ans de paid media en agence avant de lancer
              Acquiz Agency. Les recommandations viennent de ce qui est appliqué au quotidien sur les comptes.
            </p>
            <Link href="/a-propos" className="mt-3 inline-block font-body text-sm font-semibold text-charcoal underline underline-offset-4">
              Notre histoire
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-6 pb-16">
      <section className="mt-14">
        <h2 className="font-display text-2xl font-semibold text-charcoal">
          Faire un premier diagnostic vous-même
        </h2>
        <p className="mt-4 font-body leading-relaxed text-charcoal/75">
          Avant de nous contacter, voici cinq vérifications rapides. Si vous répondez « non » ou « je ne
          sais pas » à plusieurs d&apos;entre elles, un audit vous fera gagner du temps et de l&apos;argent.
        </p>
        <ul className="mt-4 space-y-2 font-body text-charcoal/75">
          {selfCheck.map((c) => (
            <li key={c} className="flex gap-3">
              <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-charcoal" />
              <span>{c}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 font-body leading-relaxed text-charcoal/75">
          Pour approfondir :{" "}
          <Link href="/blog/pixel-meta-api-conversions-tracking" className="underline underline-offset-4 hover:text-charcoal">
            mettre en place un tracking fiable
          </Link>
          ,{" "}
          <Link href="/blog/roas-calcul-objectif" className="underline underline-offset-4 hover:text-charcoal">
            calculer son ROAS et son objectif
          </Link>{" "}
          et{" "}
          <Link href="/blog/landing-page-7-elements-conversion" className="underline underline-offset-4 hover:text-charcoal">
            les 7 éléments d&apos;une landing page qui convertit
          </Link>
          .
        </p>
      </section>

      <section className="mt-14">
        <h2 className="font-display text-2xl font-semibold text-charcoal">Questions fréquentes</h2>
        <div className="mt-6 divide-y divide-charcoal/10 rounded-3xl border border-charcoal/10 bg-white/60">
          {faq.map((f) => (
            <details key={f.q} className="group px-6 py-4">
              <summary className="cursor-pointer list-none font-display font-semibold text-charcoal">
                <span className="flex items-center justify-between gap-4">
                  {f.q}
                  <span aria-hidden="true" className="transition-transform group-open:rotate-45">+</span>
                </span>
              </summary>
              <p className="mt-3 font-body leading-relaxed text-charcoal/75">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      </div>
    </article>
  );
}
