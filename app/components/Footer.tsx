"use client";

import Image from "next/image";
import Link from "next/link";
import { services } from "../lib/services";
import { SITE_EMAIL, SITE_PHONE, SITE_PHONE_HREF } from "../lib/site";

const columns = [
  {
    title: "Prestations",
    links: services.map((s) => ({ href: `/services/${s.slug}`, label: s.name })),
  },
  {
    title: "Agence",
    links: [
      { href: "/a-propos", label: "À propos" },
      { href: "/audit-gratuit", label: "Audit gratuit" },
      { href: "/blog", label: "Blog" },
      { href: "/contact", label: "Parler à un expert" },
    ],
  },
  {
    title: "Légal",
    links: [
      { href: "/mentions-legales", label: "Mentions légales" },
      { href: "/politique-de-confidentialite", label: "Politique de confidentialité" },
    ],
  },
];

const logo = (
  <Image
    src="/logo/wordmark-cream.png"
    alt="Acquiz Agency"
    width={160}
    height={77}
    className="h-10 w-auto"
  />
);

const copyright = "© 2026 Acquiz Agency — SIRET 94462089700016";

export default function Footer({ minimal = false }: { minimal?: boolean }) {
  // Landing page publicitaire : uniquement les mentions obligatoires
  if (minimal) {
    return (
      <footer className="border-t border-charcoal/10 bg-charcoal py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
          {logo}
          <p className="font-body text-sm text-cream/60">{copyright}</p>
          <div className="flex gap-6 font-body text-sm text-cream/60">
            {columns[2].links.map((l) => (
              <Link key={l.href} href={l.href} className="hover:text-cream">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="border-t border-charcoal/10 bg-charcoal pb-8 pt-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-10 sm:grid-cols-3 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="font-body text-sm text-cream/60 sm:col-span-3 lg:col-span-1">
            {logo}
            <p className="mt-4 max-w-xs">
              Agence d&apos;acquisition en publicité en ligne, partout en France.
            </p>
            <p className="mt-4 flex flex-col gap-1">
              <a href={`mailto:${SITE_EMAIL}`} className="hover:text-cream">
                {SITE_EMAIL}
              </a>
              <a href={SITE_PHONE_HREF} className="hover:text-cream">
                {SITE_PHONE}
              </a>
            </p>
          </div>
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <p className="font-display text-sm font-semibold uppercase tracking-wider text-cream">
                {col.title}
              </p>
              <ul className="mt-4 space-y-2.5 font-body text-sm text-cream/60">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="hover:text-cream">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="mt-12 border-t border-cream/10 pt-6 font-body text-sm text-cream/50">
          {copyright}
        </p>
      </div>
    </footer>
  );
}
