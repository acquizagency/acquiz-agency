import AuditBanner from "../components/AuditBanner";
import Footer from "../components/Footer";
import SiteHeader from "../components/site/SiteHeader";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AuditBanner />
      <SiteHeader />
      <main className="bg-cream">{children}</main>
      <Footer />
    </>
  );
}
