"use client";

import { useInView } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import FadeIn from "./FadeIn";

// Le 1er logo est dans le fondu de gauche : les quatre suivants sont les mieux
// placés à l'apparition du bandeau.
const clients = [
  { file: "/1-removebg-preview.png", name: "Agencity" },
  // Logo sur fond plein : carré arrondi, sans fusion avec le fond de page
  { file: "/laforet.png", name: "Laforêt", tile: true },
  { file: "/2-removebg-preview.png", name: "UPEC" },
  { file: "/lefebvre-dalloz.png", name: "Lefebvre Dalloz" },
  { file: "/fd-logo.png", name: "FD" },
  { file: "/mirakle.png", name: "Mirakle" },
  { file: "/4-removebg-preview.png", name: "AB Prestige" },
  { file: "/5-removebg-preview.png", name: "Les Ateliers du Détailing" },
  { file: "/6-removebg-preview.png", name: "Kiosque Immobilier" },
];

export default function LogoBar() {
  const track = useRef<HTMLDivElement>(null);
  const seen = useInView(track, { once: true });

  return (
    <section className="border-y border-charcoal/10 py-12">
      <FadeIn>
        <p className="mb-8 text-center font-body text-sm uppercase tracking-wider text-charcoal/50">
          Ils nous ont fait confiance
        </p>
        <div
          className="overflow-hidden"
          style={{
            maskImage:
              "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          }}
        >
          <div
            ref={track}
            className="animate-marquee flex w-max gap-12"
            style={seen ? undefined : { animationPlayState: "paused" }}
          >
            {[...clients, ...clients].map((client, i) => (
              <div
                key={`${client.name}-${i}`}
                className="flex h-28 w-48 shrink-0 items-center justify-center"
              >
                <Image
                  src={client.file}
                  alt={client.name}
                  width={260}
                  height={104}
                  loading="eager"
                  className={"tile" in client ? "h-20 w-20 rounded-xl" : "h-20 w-full object-contain"}
                  style={"tile" in client ? undefined : { mixBlendMode: "multiply" }}
                />
              </div>
            ))}
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
