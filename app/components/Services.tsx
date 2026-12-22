"use client";

import Image from "next/image";
import Link from "next/link";
import FadeIn from "./FadeIn";
import { LandingPageIcon, type IconComponent } from "./PlatformIcon";

type Service = {
  slug: string;
  platform: string;
  sub: string;
  desc: string;
  logo?: string;
  fullBleedLogo?: boolean;
  badgeClassName?: string;
  Icon?: IconComponent;
};

const services: Service[] = [
  {
    slug: "meta-ads",
    platform: "Meta Ads",
    sub: "Facebook & Instagram",
    desc: "Campagnes de conversion, lead gen, retargeting. Structure professionnelle, créatives qui performent, optimisation continue.",
    logo: "/platform-logos/meta.png",
  },
  {
    slug: "google-ads",
    platform: "Google Ads",
    sub: "SEA",
    desc: "Search, Shopping, PMax. Nous construisons des comptes qui capturent l'intention d'achat et protègent votre budget.",
    logo: "/platform-logos/google-ads.png",
  },
  {
    slug: "tiktok-ads",
    platform: "TikTok Ads",
    sub: "Social Ads",
    desc: "Créas vidéos virales, hooks efficaces, ciblage précis. CPM parmi les plus bas du marché.",
    logo: "/platform-logos/tiktok-white.png",
    badgeClassName: "bg-black",
  },
  {
    slug: "linkedin-ads",
    platform: "LinkedIn Ads",
    sub: "Social Ads",
    desc: "Sponsored Content, Lead Gen Forms. Idéal pour toucher les bons décideurs B2B avec un message impactant.",
    logo: "/platform-logos/linkedin.png",
    fullBleedLogo: true,
  },
  {
    slug: "snap-ads",
    platform: "Snap Ads",
    sub: "Social Ads",
    desc: "Formats immersifs et créas vidéos natives, pour toucher une audience jeune et mobile. Coûts d'acquisition souvent très compétitifs.",
    logo: "/platform-logos/snapchat.png",
    badgeClassName: "bg-[#FFFC00]",
  },
  {
    slug: "chatgpt-ads",
    platform: "ChatGPT Ads",
    sub: "Publicité IA",
    desc: "Annonces sous les réponses de ChatGPT : éligibilité, indices de contexte, créas et mesure, avec un budget de test maîtrisé.",
    logo: "/platform-logos/chatgpt.png",
  },
  {
    slug: "landing-page-cro",
    platform: "Landing Page",
    sub: "CRO",
    desc: "Nous concevons et développons des pages optimisées grâce à une nouvelle méthode unique pour transformer vos visiteurs en leads ou clients : message clair, un seul objectif, chargement rapide. Livraison en 72h.",
    Icon: LandingPageIcon,
  },
];

function Card({ linked, slug, children }: { linked: boolean; slug: string; children: React.ReactNode }) {
  const base = "block h-full rounded-2xl border border-charcoal/10 bg-white/50 p-8";
  return linked ? (
    <Link href={`/services/${slug}`} className={`group ${base} transition-colors hover:border-charcoal/30`}>
      {children}
    </Link>
  ) : (
    <div className={base}>{children}</div>
  );
}

export default function Services({ linked = true, hide = [] }: { linked?: boolean; hide?: string[] }) {
  const list = services.filter((s) => !hide.includes(s.slug));

  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <FadeIn>
        <p className="text-center font-body text-sm uppercase tracking-wider text-charcoal/50">
          Ce que nous faisons
        </p>
        <h2 className="mt-4 text-center font-display text-3xl font-bold text-charcoal sm:text-4xl">
          Nos leviers. Une seule obsession : votre ROI.
        </h2>
      </FadeIn>

      <div className="mt-14 grid gap-6 sm:grid-cols-2">
        {list.map(({ slug, platform, sub, desc, logo, fullBleedLogo, badgeClassName, Icon }, i) => (
          <div key={platform} className={list.length % 2 === 1 && i === list.length - 1 ? "sm:col-span-2" : ""}>
          <FadeIn delay={i * 0.1}>
            <Card linked={linked} slug={slug}>
              <span
                className={`flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl ${
                  badgeClassName ?? (logo ? (fullBleedLogo ? "" : "bg-white") : "bg-charcoal text-cream")
                }`}
              >
                {logo ? (
                  <Image
                    src={logo}
                    alt={platform}
                    width={fullBleedLogo ? 48 : 28}
                    height={fullBleedLogo ? 48 : 28}
                    className={fullBleedLogo ? "h-12 w-12 object-cover" : "h-7 w-7 object-contain"}
                  />
                ) : (
                  Icon && <Icon className="h-6 w-6" />
                )}
              </span>
              <h3 className="mt-5 font-display text-xl font-bold text-charcoal">
                {platform}
                {sub && <span className="ml-2 font-body text-sm font-normal text-charcoal/50">{sub}</span>}
              </h3>
              <p className="mt-3 font-body text-charcoal/70">{desc}</p>
              {linked && (
                <span className="mt-5 inline-block font-body text-sm font-semibold text-charcoal">
                  En savoir plus{" "}
                  <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                </span>
              )}
            </Card>
          </FadeIn>
          </div>
        ))}
      </div>
    </section>
  );
}
