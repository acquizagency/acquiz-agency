import Image from "next/image";
import { LandingPageIcon } from "../PlatformIcon";
import type { ServicePageData } from "../../lib/services";

export default function ServiceBadge({
  service,
  size = "md",
}: {
  service: ServicePageData;
  size?: "sm" | "md" | "lg";
}) {
  const { box, px, inner, innerPx, icon } = {
    sm: { box: "h-9 w-9 rounded-lg", px: 36, inner: "h-5 w-5", innerPx: 20, icon: "h-5 w-5" },
    md: { box: "h-12 w-12 rounded-xl", px: 48, inner: "h-7 w-7", innerPx: 28, icon: "h-6 w-6" },
    lg: { box: "h-16 w-16 rounded-2xl", px: 64, inner: "h-9 w-9", innerPx: 36, icon: "h-8 w-8" },
  }[size];

  const background =
    service.badgeClassName ??
    (service.logo ? (service.fullBleedLogo ? "" : "bg-white") : "bg-charcoal text-cream");

  return (
    <span
      className={`flex shrink-0 items-center justify-center overflow-hidden border border-charcoal/5 ${box} ${background}`}
    >
      {service.logo ? (
        service.fullBleedLogo ? (
          <Image
            src={service.logo}
            alt=""
            width={px}
            height={px}
            className="h-full w-full object-cover"
          />
        ) : (
          <Image
            src={service.logo}
            alt=""
            width={innerPx}
            height={innerPx}
            className={`${inner} object-contain`}
          />
        )
      ) : (
        <LandingPageIcon className={icon} />
      )}
    </span>
  );
}
