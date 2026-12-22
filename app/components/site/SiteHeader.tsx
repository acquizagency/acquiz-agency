"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { href: "/services", label: "Services" },
  { href: "/audit-gratuit", label: "Audit gratuit" },
  { href: "/blog", label: "Blog" },
  { href: "/a-propos", label: "À propos" },
  { href: "/contact", label: "Contact" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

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
          className="rounded-full border border-charcoal/20 px-4 py-2 font-body text-sm font-semibold text-charcoal md:hidden"
        >
          {open ? "Fermer" : "Menu"}
        </button>

        <nav
          id="menu-principal"
          aria-label="Navigation principale"
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col gap-1 border-b border-charcoal/10 bg-cream px-6 py-4 font-body text-base text-charcoal/80 md:static md:flex md:flex-row md:items-center md:gap-7 md:border-0 md:bg-transparent md:p-0 md:text-sm`}
        >
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={pathname === l.href ? "page" : undefined}
              className="py-2 hover:text-charcoal aria-[current=page]:font-semibold aria-[current=page]:text-charcoal md:py-0"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
