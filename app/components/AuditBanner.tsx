import Link from "next/link";

export default function AuditBanner({ href = "/contact" }: { href?: string }) {
  return (
    <Link
      href={href}
      className="banner-in flex flex-wrap items-center justify-center gap-x-3 gap-y-1 bg-charcoal px-4 py-2.5 text-center font-body text-sm text-cream"
    >
      <span aria-hidden="true" className="relative flex h-2 w-2">
        <span className="absolute h-full w-full rounded-full bg-cream opacity-75 motion-safe:animate-ping" />
        <span className="relative h-2 w-2 rounded-full bg-cream" />
      </span>
      <span>
        <strong className="font-semibold">Audit offert</strong> de vos campagnes
        <span className="hidden sm:inline"> publicitaires</span>
      </span>
      <span className="font-semibold underline underline-offset-4">
        J&apos;en profite{" "}
        <span aria-hidden="true" className="banner-arrow inline-block">
          →
        </span>
      </span>
    </Link>
  );
}
