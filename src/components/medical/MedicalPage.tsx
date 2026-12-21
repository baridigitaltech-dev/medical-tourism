import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { WhatsAppLink } from "@/components/analytics/TrackedActions";
import { PageEvents } from "@/components/analytics/PageEvents";
import { CalendlyMeeting } from "@/components/medical/CalendlyMeeting";
import { ConsultLink, StickyConsult } from "@/components/medical/ConsultLink";
import { EnquiryForm } from "@/components/medical/EnquiryForm";
import { MedicalHeader } from "@/components/medical/MedicalHeader";
import { MeetingLink } from "@/components/medical/MeetingLink";
import { ServiceCards } from "@/components/medical/ServiceCards";
import { Footer } from "@/components/landing/Footer";
import { FloatingWhatsApp } from "@/components/landing/FloatingWhatsApp";
import { Reveal } from "@/components/landing/Reveal";
import { faqs, journey, markets, medicalWhatsAppMessage } from "@/content/medical";

export function MedicalPage() {
  return (
    <div data-theme="medical-tourism">
      <PageEvents event="landing_page_view" funnel="medical-tourism" />
      <MedicalHeader />
      <main id="main">
        <section id="overview" className="text-navy">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:py-24 lg:grid-cols-[minmax(0,1.1fr)_minmax(280px,0.9fr)]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brass">International patient coordination</p>
              <h1 className="mt-4 max-w-3xl font-display text-[clamp(2.3rem,5vw,4.2rem)] font-semibold leading-[1.05] tracking-[-0.04em]">
                Explore Quality Healthcare Options in India, With the Support You Need.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
                From exploring treatment options to coordinating hospital consultations and understanding estimated costs, get organised support throughout your healthcare journey in India.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ConsultLink location="hero">
                  Book a Free Initial Consultation
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ConsultLink>
                <MeetingLink location="hero">Book a meeting</MeetingLink>
                <WhatsAppLink message={medicalWhatsAppMessage} funnel="medical-tourism" location="hero" exactMessage>
                  Contact Us on WhatsApp
                </WhatsAppLink>
              </div>
              <p className="mt-5 max-w-xl text-sm leading-6 text-muted">
                The initial conversation is a coordination discussion with Bari Digital. It is not a medical consultation with a doctor, and it does not diagnose or recommend treatment. Whether this first conversation is offered without a fee still needs Bari Digital’s confirmation.
              </p>
            </div>
            <figure className="overflow-hidden rounded-[24px] border border-line bg-white">
              <Image
                src="/medical/coordination.jpg"
                alt="Illustrative consultation table. Not a hospital, doctor, or patient."
                width={960}
                height={720}
                priority
                className="h-auto w-full object-cover"
              />
              <figcaption className="px-4 py-3 text-xs leading-5 text-muted">
                Illustrative photograph. Not a partner hospital, a clinician, or a patient result.
              </figcaption>
            </figure>
          </div>
        </section>

        <section id="markets" className="px-5 py-20">
          <div className="mx-auto max-w-6xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass">Who this page is for</p>
            <h2 className="mt-3 max-w-3xl font-display text-4xl font-semibold tracking-tight text-navy">Support for patients and families in four markets</h2>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {markets.map((market) => (
                <Reveal key={market.id} className="rounded-[20px] border border-line bg-white p-6">
                  <h3 className="font-display text-2xl font-semibold text-navy">{market.name}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted">{market.body}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <ServiceCards />

        <section id="journey" className="px-5 py-20">
          <div className="mx-auto max-w-6xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass">Patient journey</p>
            <h2 className="mt-3 max-w-3xl font-display text-4xl font-semibold tracking-tight text-navy">Six coordination steps, separate from clinical decisions</h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
              Bari Digital’s role is administrative coordination. Diagnosis, treatment recommendations, and clinical decisions remain with qualified healthcare professionals.
            </p>
            <ol className="mt-10 grid gap-4 md:grid-cols-2">
              {journey.map((step, index) => (
                <Reveal key={step.title} as="li" className="rounded-[20px] border border-line bg-white p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass">Step {index + 1}</p>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-navy">{step.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted">{step.body}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        <section id="trust" className="bg-white px-5 py-20">
          <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-2">
            <TrustCard title="How coordination works" body="You share a treatment interest. The team identifies the next administrative question. A provider review happens only when a verified hospital agrees to look at the enquiry." />
            <TrustCard title="Hospital verification approach" body="Before a hospital is named, the intended checks are international-patient contacts, doctor credentials supplied by the provider, written responsibilities, and permission to market that relationship. Those checks are not complete, so no hospital is listed." />
            <TrustCard title="Transparent quotations" body="A useful quotation should separate hospital charges, any coordination fee, travel and accommodation, and excluded expenses. This page does not publish prices or savings." />
            <TrustCard title="Patient support" body="Support means helping you understand the next coordination step, the documents a provider may request later, and who to contact. It does not include clinical advice." />
            <TrustCard title="Travel and accommodation" body="Flight, hotel, and local transport questions can be discussed after a treatment plan is clearer. Help is subject to availability and written agreements." />
            <TrustCard title="Documents and privacy" body="This form does not collect medical records. If reports are needed later, they should move through a secured process with consent. Cross-border privacy terms still need legal review." />
          </div>
        </section>

        <section id="enquiry" className="px-5 py-20">
          <div className="mx-auto grid max-w-6xl items-start gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass">Initial consultation</p>
              <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-navy">Book Your Initial Consultation</h2>
              <p className="mt-4 text-base leading-7 text-muted">
                Use this form to request a coordination conversation. Preferred times are a request, not a confirmed appointment with a doctor.
              </p>
              <div className="mt-6 flex flex-col gap-3">
                <MeetingLink location="enquiry">Book a meeting</MeetingLink>
                <WhatsAppLink message={medicalWhatsAppMessage} funnel="medical-tourism" location="enquiry" exactMessage>
                  Contact Us on WhatsApp
                </WhatsAppLink>
              </div>
            </div>
            <EnquiryForm />
          </div>
        </section>

        <section id="meeting" className="bg-white px-5 py-20 pb-32 md:pb-20">
          <div className="mx-auto max-w-6xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass">Meeting</p>
            <h2 className="mt-3 max-w-3xl font-display text-4xl font-semibold tracking-tight text-navy">Choose a time for a coordination meeting</h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
              Calendly opens Bari Digital’s existing meeting calendar. This meeting is a coordination conversation. It is not a medical consultation with a doctor.
            </p>
            <div className="mt-6">
              <MeetingLink location="meeting">Book a meeting on Calendly</MeetingLink>
            </div>
            <div className="mt-8">
              <CalendlyMeeting />
            </div>
          </div>
        </section>

        <section id="faq" className="bg-white px-5 py-20">
          <div className="mx-auto max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass">Questions</p>
            <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-navy">International patient FAQs</h2>
            <div className="mt-8 space-y-3">
              {faqs.map((item) => (
                <details key={item.question} className="rounded-[16px] border border-line bg-paper px-5 py-4">
                  <summary className="cursor-pointer font-semibold text-navy">{item.question}</summary>
                  <p className="mt-3 text-sm leading-6 text-muted">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 py-16">
          <div className="mx-auto max-w-6xl rounded-[24px] border border-line bg-white p-6 md:p-8">
            <h2 className="font-display text-2xl font-semibold text-navy">Medical disclaimer</h2>
            <div className="mt-4 space-y-3 text-sm leading-6 text-muted">
              <p>Bari Digital does not diagnose, prescribe, or recommend a procedure. Treatment decisions belong to qualified healthcare professionals.</p>
              <p>No treatment outcome, success rate, accreditation, or saving is promised. Any future price must come from a hospital quotation with inclusions and exclusions.</p>
              <p>This page does not claim a hospital affiliation. Transplant coordination and organ arrangements are not offered.</p>
              <p>Claims about free consultations, named hospitals, doctor credentials, and patient stories stay unpublished until legal, clinical, and hospital approval.</p>
            </div>
          </div>
        </section>

        <section className="px-5 pb-24">
          <div className="mx-auto max-w-6xl rounded-[24px] border border-line bg-white px-6 py-12 text-navy md:px-12">
            <h2 className="max-w-2xl font-display text-4xl font-semibold tracking-tight">Start with a coordination conversation</h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
              Tell us the speciality you want to explore. A clinician decides what care is appropriate. This page does not.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ConsultLink location="final">Book Your Initial Consultation</ConsultLink>
              <MeetingLink location="final">Book a meeting</MeetingLink>
              <WhatsAppLink message={medicalWhatsAppMessage} funnel="medical-tourism" location="final" exactMessage>
                Contact Us on WhatsApp
              </WhatsAppLink>
            </div>
          </div>
        </section>
      </main>
      <Footer note="International medical tourism coordination. Hospital names, prices, and outcomes are published only after verification and approval." />
      <FloatingWhatsApp message={medicalWhatsAppMessage} funnel="medical-tourism" />
      <StickyConsult />
    </div>
  );
}

function TrustCard({ title, body }: { title: string; body: string }) {
  return (
    <Reveal className="rounded-[20px] border border-line bg-paper p-6">
      <h3 className="font-display text-xl font-semibold text-navy">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-muted">{body}</p>
    </Reveal>
  );
}

