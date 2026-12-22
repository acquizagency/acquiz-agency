import type { Metadata } from "next";
import { SITE_NAME, absoluteUrl } from "./site";

export const OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "Acquiz Agency — Agence d'acquisition en publicité en ligne",
};

type BuildMetadataInput = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
  image?: { url: string; width: number; height: number; alt: string };
};

export function buildMetadata({
  title,
  description,
  path,
  type = "website",
  publishedTime,
  image = OG_IMAGE,
}: BuildMetadataInput): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      locale: "fr_FR",
      siteName: SITE_NAME,
      title,
      description,
      url: path,
      images: [image],
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.url],
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${absoluteUrl("/")}/#organization`,
  name: SITE_NAME,
  alternateName: "Acquiz",
  url: absoluteUrl("/"),
  logo: absoluteUrl("/logo/monogram-dark.png"),
  image: absoluteUrl("/og-image.png"),
  description:
    "Acquiz Agency (Acquiz) est une agence d'acquisition en publicité en ligne : Meta Ads, Google Ads, TikTok Ads, LinkedIn Ads, Snap Ads, ChatGPT Ads et landing pages optimisées pour la conversion.",
  email: "contact@acquiz.fr",
  telephone: "+33767817910",
  founder: { "@type": "Person", name: "Amin Da Silva" },
  address: {
    "@type": "PostalAddress",
    postalCode: "93010",
    addressLocality: "Bondy",
    addressCountry: "FR",
  },
  identifier: { "@type": "PropertyValue", propertyID: "SIRET", value: "94462089700016" },
  areaServed: { "@type": "Country", name: "France" },
  sameAs: ["https://www.malt.fr/profile/amindasilva"],
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  alternateName: ["Acquiz", "acquiz.fr"],
  url: absoluteUrl("/"),
  inLanguage: "fr-FR",
  publisher: { "@id": `${absoluteUrl("/")}/#organization` },
};
