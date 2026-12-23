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

// Les 7 prestations et un lien vers la page d'ensemble : 4 lignes sur 2 colonnes
const submenu = [
  ...services.map((service) => ({
    href: `/services/${service.slug}`,
    label: service.name,
    icon: <ServiceBadge service={service} size="sm" />,
  })),
  {
    href: "/services",
    label: "Tous les services",
    icon: (
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-charcoal/15 text-lg">
        +
      </span>
    ),
  },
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
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-2.5">
        <Link href="/" aria-label="Acquiz Agency — accueil">
          <Image
            src="/logo/wordmark-dark.png"
            alt="Acquiz Agency"
            width={220}
            height={106}
            priority
            className="h-11 w-auto"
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
                  ? "visible grid-rows-[1fr] opacity-100 md:translate-y-0 md:scale-100"
                  : "invisible grid-rows-[0fr] opacity-0 md:-translate-y-2 md:scale-[0.98]"
              } grid transition-[grid-template-rows,opacity,transform,visibility] duration-500 md:absolute md:-left-20 md:top-full md:block md:w-[32rem] md:origin-top md:duration-300`}
            >
              <ul className="grid min-h-0 grid-cols-2 gap-2 overflow-hidden md:gap-1 md:overflow-visible md:rounded-3xl md:border md:border-charcoal/10 md:bg-cream md:p-3 md:shadow-2xl md:shadow-charcoal/10">
                {submenu.map((item, i) => (
                  <li
                    key={item.href}
                    // apparition en cascade, sans retarder l'animation de survol
                    style={{ transitionDelay: sub ? `${i * 30}ms` : "0ms" }}
                    className={`transition-[opacity,transform] duration-500 ${
                      sub ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
                    }`}
                  >
                    <Link
                      href={item.href}
                      onClick={() => {
                        setOpen(false);
                        setSub(false);
                      }}
                      aria-current={pathname === item.href ? "page" : undefined}
                      className="group/item flex h-full items-center gap-2.5 rounded-2xl border border-charcoal/10 bg-white/60 p-2 text-sm leading-tight transition-[background-color,border-color,box-shadow,transform,color] duration-500 active:scale-95 active:bg-white active:shadow-md md:gap-3 md:border-transparent md:bg-transparent hover:border-charcoal/10 hover:bg-white hover:text-charcoal hover:shadow-lg hover:shadow-charcoal/5 aria-[current=page]:font-semibold aria-[current=page]:text-charcoal md:p-2.5 md:hover:-translate-y-0.5"
                    >
                      <span className="transition-transform duration-500 group-hover/item:-rotate-6 group-hover/item:scale-110 group-active/item:-rotate-6 group-active/item:scale-110">
                        {item.icon}
                      </span>
                      <span className="flex-1">{item.label}</span>
                      <span
                        aria-hidden="true"
                        className="hidden -translate-x-2 opacity-0 transition-[opacity,transform] duration-500 group-hover/item:translate-x-0 group-hover/item:opacity-100 md:block"
                      >
                        →
                      </span>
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
