import type { Metadata } from "next";
import Breadcrumbs from "../../components/site/Breadcrumbs";
import JsonLd from "../../components/site/JsonLd";
import ContactForm from "../../components/ContactForm";
import { breadcrumbJsonLd, buildMetadata } from "../../lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contact : audit gratuit | Acquiz Agency",
  description:
    "Contactez Acquiz Agency pour un audit gratuit de vos campagnes publicitaires. Formulaire, e-mail et téléphone, réponse sous 24h.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 pt-10">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Accueil", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <Breadcrumbs items={[{ name: "Accueil", path: "/" }, { name: "Contact" }]} />
      <h1 className="mt-8 text-center font-display text-4xl font-bold text-charcoal sm:text-5xl">
        Contactez Acquiz Agency
      </h1>
      <ContactForm />
    </div>
  );
}
