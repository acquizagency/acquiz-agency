import type { Metadata } from "next";
import AuditBanner from "../components/AuditBanner";
import Hero from "../components/Hero";
import LogoBar from "../components/LogoBar";
import Problem from "../components/Problem";
import Stats from "../components/Stats";
import Services from "../components/Services";
import WhyUs from "../components/WhyUs";
import CtaMid from "../components/CtaMid";
import Process from "../components/Process";
import Faq from "../components/Faq";
import ContactForm from "../components/ContactForm";
import Footer from "../components/Footer";

// Landing page réservée aux publicités : pas de menu ni de liens sortants,
// et exclue de Google pour ne pas concurrencer la page d'accueil.
export const metadata: Metadata = {
  robots: { index: false, follow: true },
};

export default function LandingPage() {
  return (
    <main>
      <AuditBanner href="#contact" />
      <Hero />
      <LogoBar />
      <Problem />
      <Stats />
      <Services linked={false} />
      <WhyUs />
      <CtaMid />
      <Process />
      <Faq />
      <ContactForm />
      <Footer minimal />
    </main>
  );
}
