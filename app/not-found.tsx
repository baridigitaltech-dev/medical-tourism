import Link from "next/link";
import { SiteChrome } from "@/components/landing/SiteChrome";
import { medicalWhatsAppMessage } from "@/content/medical";

export default function NotFound() {
  return (
    <SiteChrome message={medicalWhatsAppMessage} funnel="medical-tourism" showCta={false}>
      <section className="mx-auto max-w-3xl px-5 py-20">
        <h1 className="font-display text-4xl font-semibold tracking-tight text-navy">That page is not on this site.</h1>
        <p className="mt-4 text-base leading-7 text-muted">Return to the coordination page, or use WhatsApp.</p>
        <Link className="mt-6 inline-flex text-sm font-semibold text-blue" href="/">
          Home
        </Link>
      </section>
    </SiteChrome>
  );
}
