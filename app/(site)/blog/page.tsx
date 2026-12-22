import type { Metadata } from "next";
import BlogGrid from "../../components/blog/BlogGrid";
import Breadcrumbs from "../../components/site/Breadcrumbs";
import JsonLd from "../../components/site/JsonLd";
import { toPostCard } from "../../lib/postCards";
import { categories } from "../../lib/postMeta";
import { posts } from "../../lib/posts";
import { breadcrumbJsonLd, buildMetadata } from "../../lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Blog acquisition & publicité en ligne | Acquiz Agency",
  description:
    "Guides pratiques sur le ROAS, Meta Ads, Google Ads et l'optimisation de landing pages pour générer plus de leads et de ventes.",
  path: "/blog",
});

export default function BlogIndex() {
  const cards = [...posts].sort((a, b) => b.date.localeCompare(a.date)).map(toPostCard);
  const used = categories.filter((c) => cards.some((p) => p.category === c));

  return (
    <div className="mx-auto max-w-5xl px-6 py-10 sm:py-14">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Accueil", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
      />
      <Breadcrumbs items={[{ name: "Accueil", path: "/" }, { name: "Blog" }]} />
      <h1 className="mt-6 font-display text-3xl font-bold text-charcoal sm:text-5xl">
        Blog acquisition & publicité en ligne
      </h1>
      <p className="mt-5 max-w-2xl font-body text-lg text-charcoal/70">
        Des guides concrets pour piloter vos campagnes et améliorer votre rentabilité publicitaire.
      </p>
      <BlogGrid posts={cards} categories={used} />
    </div>
  );
}
