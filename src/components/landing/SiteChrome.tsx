import { FloatingWhatsApp } from "@/components/landing/FloatingWhatsApp";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { ConfigNotice } from "@/components/landing/ConfigNotice";

export function SiteChrome({
  children,
  message,
  funnel,
  showCta = true,
}: {
  children: React.ReactNode;
  message: string;
  funnel?: string;
  showCta?: boolean;
}) {
  return (
    <>
      <ConfigNotice />
      <Header mode="minimal" funnel={funnel} showCta={showCta} />
      <main id="main">{children}</main>
      <Footer />
      <FloatingWhatsApp message={message} funnel={funnel} />
    </>
  );
}
