import type { Metadata } from "next";
import { SiteChrome } from "@/components/landing/SiteChrome";
import { medicalWhatsAppMessage } from "@/content/medical";
import { getPublicConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy notice | Bari Digital",
  description: "How Bari Digital uses contact details submitted through the medical coordination enquiry form.",
};

export default function PrivacyPage() {
  const email = getPublicConfig().contactEmail;
  return (
    <SiteChrome message={medicalWhatsAppMessage} funnel="medical-tourism" showCta={false}>
      <article className="mx-auto max-w-3xl px-5 py-16">
        <h1 className="font-display text-4xl font-semibold tracking-tight text-navy">Privacy notice</h1>
        <div className="mt-6 space-y-4 text-base leading-7 text-muted">
          <p>
            When you send an enquiry, Bari Digital collects your name, country of residence, email, WhatsApp number, the speciality you want to explore, your preferred contact method, a preferred time, and an optional short note.
          </p>
          <p>
            The form is not for medical records, diagnoses, or a detailed health history. If documents are needed later, they should be shared only through a secured process with your consent.
          </p>
          <p>
            These details are used to reply to the enquiry and are recorded for the coordination team. They are not sold. A copy of the enquiry is sent from {email} to the coordination inbox. A confirmation email is sent to the address entered on the form when that address can receive it. Communication consent covers contact about this enquiry. It is not consent for medical advice.
          </p>
          <p>
            To ask for a correction or deletion, email {email} and include the enquiry reference if you have one. Cross-border privacy terms for international patients still need legal review before launch.
          </p>
          <p>Analytics, if enabled, loads only after you allow it. Declining analytics does not block the form or WhatsApp. Treatment details are not sent to advertising analytics.</p>
        </div>
      </article>
    </SiteChrome>
  );
}
