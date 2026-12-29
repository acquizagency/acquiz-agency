import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Breadcrumbs from "../../../components/site/Breadcrumbs";
import PostCard from "../../../components/blog/PostCard";
import CtaBand from "../../../components/site/CtaBand";
import JsonLd from "../../../components/site/JsonLd";
import ServiceBadge from "../../../components/site/ServiceBadge";
import { getService, services } from "../../../lib/services";
import { toPostCard } from "../../../lib/postCards";
import { getPostMeta } from "../../../lib/postMeta";
import { getPost, type Post } from "../../../lib/posts";
import { serviceLayouts } from "../../../lib/serviceLayout";
import { breadcrumbJsonLd, buildMetadata } from "../../../lib/seo";
import { SITE_NAME, absoluteUrl } from "../../../lib/site";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return buildMetadata({
    title: s.metaTitle,
    description: s.metaDescription,
    path: `/services/${s.slug}`,
    image: { url: `/services/${s.slug}.jpg`, width: 1200, height: 630, alt: s.imageAlt },
  });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  const path = `/services/${s.slug}`;
  const crumbs = [
    { name: "Accueil", path: "/" },
    { name: "Services", path: "/services" },
    { name: s.name, path },
  ];
  const related = s.relatedServices.map((slug) => getService(slug)).filter(Boolean);
  // les articles sur la plateforme du service passent en premier
  const category = s.slug === "landing-page-cro" ? "Landing page" : s.name;
  const relatedPosts = s.relatedPosts
    .map((slug) => getPost(slug))
    .filter((p): p is Post => Boolean(p))
    .sort((a, b) => Number(getPostMeta(b.slug).category === category) - Number(getPostMeta(a.slug).category === category));
  const { facts, constat, method } = serviceLayouts[s.slug];
  const blocks = s.blocks.filter((b) => b.title !== constat.replaces && b.title !== method.replaces);

  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    serviceType: s.name,
    description: s.metaDescription,
    url: absoluteUrl(path),
    image: absoluteUrl(`/services/${s.slug}.jpg`),
    provider: { "@type": "ProfessionalService", name: SITE_NAME, url: absoluteUrl("/") },
    areaServed: { "@type": "Country", name: "France" },
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: s.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const wrap = "mx-auto max-w-6xl px-6";
  const eyebrow = "font-body text-sm font-semibold uppercase tracking-wider text-charcoal/50";
  const title = "mt-3 font-display text-3xl font-bold text-charcoal sm:text-4xl";

  return (
    <article>
      <JsonLd data={serviceLd} />
      <JsonLd data={faqLd} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />

      {/* Accroche */}
      <div className={`${wrap} py-10 sm:py-14`}>
        <Breadcrumbs
          items={[{ name: "Accueil", path: "/" }, { name: "Services", path: "/services" }, { name: s.name }]}
        />

        <div className="mt-8 flex items-center gap-3">
          <ServiceBadge service={s} />
          <p className={eyebrow}>{s.name}</p>
        </div>
        <div className="mt-6 grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
          <h1 className="font-display text-4xl font-bold leading-tight text-charcoal sm:text-5xl">{s.h1}</h1>
          <div>
            <p className="font-body text-lg leading-relaxed text-charcoal/75">{s.intro}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="rounded-full bg-charcoal px-7 py-3.5 text-center font-body font-semibold text-cream transition-transform hover:scale-[1.03]"
              >
                Obtenir mon audit gratuit →
              </Link>
              <a
                href="#methode"
                className="rounded-full border border-charcoal/20 px-7 py-3.5 text-center font-body font-semibold text-charcoal transition-colors hover:border-charcoal/50"
              >
                Voir la méthode
              </a>
            </div>
          </div>
        </div>

        <ul className="mt-10 grid gap-4 sm:grid-cols-3">
          {facts.map((f) => (
            <li key={f.label} className="rounded-3xl border border-charcoal/10 bg-white/60 p-6">
              <p className="font-display text-3xl font-bold text-charcoal">{f.value}</p>
              <p className="mt-1 font-body text-sm leading-relaxed text-charcoal/65">{f.label}</p>
            </li>
          ))}
        </ul>

        <Image
          src={`/services/${s.slug}.jpg`}
          alt={s.imageAlt}
          width={1200}
          height={630}
          sizes="(max-width: 1152px) 100vw, 1104px"
          className="mt-10 h-auto w-full rounded-3xl border border-charcoal/10"
        />
      </div>

      {/* Le constat */}
      <section className={`${wrap} py-10`}>
        <p className={eyebrow}>Le constat</p>
        <h2 className={`${title} max-w-2xl`}>{constat.title}</h2>
        <p className="mt-4 max-w-2xl font-body text-lg text-charcoal/70">{constat.text}</p>
        <ul className={`mt-8 grid gap-4 sm:grid-cols-2 ${constat.cards.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
          {constat.cards.map((c, i) => (
            <li
              key={c.title}
              className="rounded-3xl border border-charcoal/10 bg-white/60 p-6 transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-charcoal/5"
            >
              <p className="font-display text-sm font-bold text-charcoal/35">0{i + 1}</p>
              <h3 className="mt-4 font-display text-lg font-semibold text-charcoal">{c.title}</h3>
              <p className="mt-2 font-body text-sm leading-relaxed text-charcoal/70">{c.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* La prestation */}
      <div className={`${wrap} py-10`}>
        {blocks.map((b) => (
          <section key={b.title} className="grid gap-4 border-t border-charcoal/10 py-10 md:grid-cols-[1fr_1.6fr] md:gap-12">
            <h2 className="font-display text-2xl font-semibold text-charcoal">{b.title}</h2>
            <div className="space-y-4">
              {b.paragraphs?.map((p) => (
                <p key={p} className="font-body leading-relaxed text-charcoal/75">
                  {p}
                </p>
              ))}
              {b.bullets && (
                <ul className="space-y-2 font-body text-charcoal/75">
                  {b.bullets.map((li) => (
                    <li key={li} className="flex gap-3">
                      <span aria-hidden="true" className="font-semibold text-charcoal">✓</span>
                      <span>{li}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        ))}
      </div>

      {/* La méthode */}
      <section id="methode" className={`${wrap} scroll-mt-20 py-10`}>
        <div className="rounded-3xl bg-charcoal px-6 py-12 text-cream sm:px-12">
          <p className="font-body text-sm font-semibold uppercase tracking-wider text-cream/50">Comment ça marche</p>
          <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">{method.title}</h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {method.steps.map((step, i) => (
              <li key={step.title} className="border-t border-cream/20 pt-5">
                <p className="font-display text-3xl font-bold text-cream/40">0{i + 1}</p>
                <h3 className="mt-3 font-display text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-cream/70">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
        <p className="mt-6 text-center font-body text-charcoal/65">
          Plus de 30 clients accompagnés, un expert certifié par les principales régies publicitaires.
        </p>
      </section>

      {/* Questions */}
      <section className={`${wrap} grid gap-6 py-14 md:grid-cols-[1fr_1.6fr] md:gap-12`}>
        <div>
          <p className={eyebrow}>Vos questions</p>
          <h2 className={title}>Questions fréquentes</h2>
        </div>
        <div className="divide-y divide-charcoal/10 rounded-3xl border border-charcoal/10 bg-white/60">
          {s.faq.map((f) => (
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

      {/* Articles et services liés */}
      <aside className={`${wrap} py-10`}>
        {relatedPosts.length > 0 && (
          <>
            <p className={eyebrow}>Pour aller plus loin</p>
            <h2 className={title}>Nos conseils {s.name}</h2>
            <ul className="mt-8 grid gap-5 md:grid-cols-3">
              {relatedPosts.slice(0, 3).map((p) => (
                <li key={p.slug}>
                  <PostCard post={toPostCard(p)} as="h3" />
                </li>
              ))}
            </ul>
          </>
        )}
        <div className="mt-10 grid gap-10 sm:grid-cols-2">
          {relatedPosts.length > 3 && (
            <div>
              <h2 className="font-display text-lg font-semibold text-charcoal">À lire aussi</h2>
              <ul className="mt-3 space-y-2 font-body text-charcoal/75">
                {relatedPosts.slice(3).map((p) => (
                  <li key={p.slug}>
                    <Link href={`/blog/${p.slug}`} className="underline underline-offset-4 hover:text-charcoal">
                      {p.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {related.length > 0 && (
            <div>
              <h2 className="font-display text-lg font-semibold text-charcoal">Services liés</h2>
              <ul className="mt-3 space-y-2 font-body text-charcoal/75">
                {related.map((r) => (
                  <li key={r!.slug}>
                    <Link href={`/services/${r!.slug}`} className="underline underline-offset-4 hover:text-charcoal">
                      {r!.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </aside>

      <div className={`${wrap} pb-16 pt-6`}>
        <CtaBand />
      </div>
    </article>
  );
}
