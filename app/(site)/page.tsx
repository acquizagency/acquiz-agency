import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import CtaBand from "../components/site/CtaBand";
import JsonLd from "../components/site/JsonLd";
import GridBackground from "../components/GridBackground";
import Faq from "../components/Faq";
import LogoBar from "../components/LogoBar";
import Services from "../components/Services";
import Stats from "../components/Stats";
import WhyUs from "../components/WhyUs";
import { faqs } from "../lib/faq";
import { posts } from "../lib/posts";
import { organizationJsonLd, websiteJsonLd } from "../lib/seo";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  const latest = [...posts]
    .sort((a, b) => (b.updated ?? b.date).localeCompare(a.updated ?? a.date))
    .slice(0, 3);

  return (
    <>
      <JsonLd data={organizationJsonLd} />
      <JsonLd data={websiteJsonLd} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />

      <section className="relative overflow-hidden">
        <GridBackground />
        <div className="relative mx-auto max-w-4xl px-6 py-20 text-center sm:py-28">
          <span className="mb-6 inline-block rounded-full border border-charcoal/20 px-5 py-2 font-body text-sm text-charcoal/70 sm:text-base">
            Agence experte en publicité en ligne Lead Gen &amp; e-commerce
          </span>
          <h1 className="font-display text-4xl font-bold leading-tight text-charcoal sm:text-6xl md:text-7xl">
            Transformez votre budget pub en{" "}
            <span
              className="rounded-md bg-charcoal px-2 text-cream"
              style={{ boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone" }}
            >
              clients, pas en clics
            </span>
            .
          </h1>
          <p className="mx-auto mt-6 max-w-2xl font-body text-lg leading-relaxed text-charcoal/70">
            Nous pilotons vos campagnes Meta Ads, Google Ads, TikTok Ads, LinkedIn Ads, Snap Ads et ChatGPT Ads, et
            nous concevons les landing pages qui transforment vos visiteurs en clients.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="rounded-full bg-charcoal px-8 py-4 font-body font-semibold text-cream transition-transform hover:scale-[1.03]"
            >
              Demander un audit gratuit →
            </Link>
            <Link
              href="/services"
              className="rounded-full border border-charcoal/20 px-8 py-4 font-body font-semibold text-charcoal transition-colors hover:border-charcoal/50"
            >
              Voir nos services
            </Link>
          </div>
        </div>
      </section>

      <LogoBar />
      <Services />
      <Stats />
      <WhyUs />

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-3xl font-bold text-charcoal sm:text-4xl">
            Nos derniers guides
          </h2>
          <Link href="/blog" className="font-body font-semibold text-charcoal underline underline-offset-4">
            Tout le blog
          </Link>
        </div>
        <ul className="mt-10 grid gap-6 sm:grid-cols-3">
          {latest.map((p) => (
            <li key={p.slug}>
              <Link href={`/blog/${p.slug}`} className="group block">
                <Image
                  src={p.image.src}
                  alt={p.image.alt}
                  width={p.image.width}
                  height={p.image.height}
                  sizes="(max-width: 640px) 100vw, 360px"
                  className="h-auto w-full rounded-2xl border border-charcoal/10"
                />
                <h3 className="mt-4 font-display text-lg font-semibold text-charcoal group-hover:underline">
                  {p.title}
                </h3>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Faq />

      <div className="mx-auto max-w-6xl px-6 pb-20">
        <CtaBand />
      </div>
    </>
  );
}
