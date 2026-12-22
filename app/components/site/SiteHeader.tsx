"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { services } from "../../lib/services";
import ServiceBadge from "./ServiceBadge";

const links = [
  { href: "/audit-gratuit", label: "Audit gratuit" },
  { href: "/blog", label: "Blog" },
  { href: "/a-propos", label: "À propos" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  // Sous-menu « Services » : survol ou clavier sur ordinateur, flèche sur mobile
  const [sub, setSub] = useState(false);

  useEffect(() => {
    setOpen(false);
    setSub(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-charcoal/10 bg-cream/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <Link href="/" aria-label="Acquiz Agency — accueil">
          <Image
            src="/logo/wordmark-dark.png"
            alt="Acquiz Agency"
            width={220}
            height={106}
            priority
            className="h-9 w-auto"
          />
        </Link>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="menu-principal"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          className="relative h-10 w-10 rounded-full border border-charcoal/20 md:hidden"
        >
          <span
            className={`absolute left-1/2 top-1/2 h-0.5 w-4 -translate-x-1/2 rounded bg-charcoal transition-transform ${
              open ? "rotate-45" : "-translate-y-1.5"
            }`}
          />
          <span
            className={`absolute left-1/2 top-1/2 h-0.5 w-4 -translate-x-1/2 rounded bg-charcoal transition-opacity ${
              open ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`absolute left-1/2 top-1/2 h-0.5 w-4 -translate-x-1/2 rounded bg-charcoal transition-transform ${
              open ? "-rotate-45" : "translate-y-1.5"
            }`}
          />
        </button>

        <nav
          id="menu-principal"
          aria-label="Navigation principale"
          className={`${
            open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-3 opacity-0"
          } absolute inset-x-0 top-full flex max-h-[calc(100dvh-7rem)] flex-col gap-1 overflow-y-auto border-b border-charcoal/10 bg-cream px-6 py-4 font-body text-base text-charcoal/80 shadow-lg shadow-charcoal/5 transition-[opacity,transform,visibility] duration-500 md:visible md:static md:max-h-none md:overflow-visible md:translate-y-0 md:flex-row md:items-center md:gap-7 md:border-0 md:bg-transparent md:p-0 md:text-sm md:opacity-100 md:shadow-none md:transition-none`}
        >
          <div
            className="relative md:-my-3 md:py-3"
            onPointerEnter={(e) => e.pointerType === "mouse" && setSub(true)}
            onPointerLeave={(e) => e.pointerType === "mouse" && setSub(false)}
            onFocus={(e) => e.target.matches(":focus-visible") && setSub(true)}
            onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setSub(false)}
            onKeyDown={(e) => e.key === "Escape" && setSub(false)}
          >
            <div
              style={{ transitionDelay: open ? "80ms" : "0ms" }}
              className={`${
                open ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"
              } flex items-center justify-between transition-[opacity,transform] duration-500 md:translate-y-0 md:opacity-100 md:!delay-0`}
            >
              <Link
                href="/services"
                onClick={() => {
                  setOpen(false);
                  setSub(false);
                }}
                aria-current={pathname === "/services" ? "page" : undefined}
                className="flex-1 py-2 transition-colors hover:text-charcoal aria-[current=page]:font-semibold aria-[current=page]:text-charcoal md:flex-none md:py-0"
              >
                Services
              </Link>
              <button
                type="button"
                onClick={() => setSub(!sub)}
                aria-expanded={sub}
                aria-controls="sous-menu-services"
                aria-label={sub ? "Masquer les services" : "Afficher les services"}
                className="flex h-9 w-9 items-center justify-center md:ml-1 md:h-4 md:w-4"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 10 10"
                  className={`h-2.5 w-2.5 transition-transform ${sub ? "rotate-180" : ""}`}
                >
                  <path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </button>
            </div>

            <div
              id="sous-menu-services"
              className={`${
                sub
                  ? "visible block opacity-100 md:translate-y-0"
                  : "hidden opacity-0 md:invisible md:block md:-translate-y-2"
              } md:absolute md:-left-4 md:top-full md:w-72 md:transition-[opacity,transform,visibility] md:duration-300`}
            >
              <ul className="pl-3 md:rounded-2xl md:border md:border-charcoal/10 md:bg-cream md:p-2 md:shadow-xl md:shadow-charcoal/10">
                {services.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/services/${service.slug}`}
                      onClick={() => {
                        setOpen(false);
                        setSub(false);
                      }}
                      aria-current={pathname === `/services/${service.slug}` ? "page" : undefined}
                      className="flex items-center gap-3 rounded-xl px-2 py-1.5 transition-colors hover:bg-charcoal/5 hover:text-charcoal aria-[current=page]:font-semibold aria-[current=page]:text-charcoal"
                    >
                      <ServiceBadge service={service} size="sm" />
                      {service.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {links.map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              aria-current={pathname === l.href ? "page" : undefined}
              style={{ transitionDelay: open ? `${125 + i * 45}ms` : "0ms" }}
              className={`${
                open ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"
              } py-2 transition-[opacity,transform,color] duration-500 hover:text-charcoal aria-[current=page]:font-semibold aria-[current=page]:text-charcoal md:translate-y-0 md:py-0 md:opacity-100 md:!delay-0`}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            aria-current={pathname === "/contact" ? "page" : undefined}
            style={{ transitionDelay: open ? `${125 + links.length * 45}ms` : "0ms" }}
            className={`${
              open ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"
            } mt-2 rounded-full bg-charcoal px-5 py-3 text-center font-semibold text-cream transition-[opacity,transform] duration-500 hover:scale-[1.03] md:mt-0 md:translate-y-0 md:py-2.5 md:opacity-100 md:!delay-0`}
          >
            Parler à un expert
          </Link>
        </nav>
      </div>
    </header>
  );
}
