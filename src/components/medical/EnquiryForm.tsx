"use client";

import { useEffect, useState } from "react";
import { contactMethods, countryOptions, specialtyOptions, timeOptions } from "@/content/medical";
import { trackingFields } from "@/content/funnels";
import { loadAttribution } from "@/lib/attribution";
import { emptyEnquiry, validateEnquiryStep, type EnquiryErrors, type EnquiryInput } from "@/lib/enquiry";
import { track } from "@/lib/tracking";
import { MeetingLink } from "@/components/medical/MeetingLink";

const fieldClass =
  "mt-2 min-h-12 w-full rounded-[14px] border border-line bg-white px-3 text-sm text-ink outline-none focus:border-blue";

export function EnquiryForm() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [input, setInput] = useState<EnquiryInput>(emptyEnquiry());
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [started, setStarted] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");
  const [reference, setReference] = useState("");
  const [confirmationEmail, setConfirmationEmail] = useState<"sent" | "not-configured" | "failed" | "">("");
  const [teamEmail, setTeamEmail] = useState<"sent" | "not-configured" | "failed" | "">("");

  useEffect(() => {
    const onSpecialty = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail;
      if (!specialtyOptions.includes(detail as (typeof specialtyOptions)[number])) return;
      setInput((current) => ({ ...current, specialty: detail }));
      setStep(1);
      document.getElementById("enquiry")?.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    window.addEventListener("bd-medical-specialty", onSpecialty);
    return () => window.removeEventListener("bd-medical-specialty", onSpecialty);
  }, []);

  function markStarted() {
    if (started) return;
    setStarted(true);
    track("qualification_form_start", trackingFields("medical-tourism"));
  }

  function update<K extends keyof EnquiryInput>(key: K, value: EnquiryInput[K]) {
    markStarted();
    setInput((current) => ({ ...current, [key]: value }));
  }

  function next() {
    const nextErrors = validateEnquiryStep(step, input);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setStep((current) => (current === 3 ? 3 : ((current + 1) as 2 | 3)));
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    const nextErrors = validateEnquiryStep(3, input);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setStatus("sending");
    setMessage("");
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...input, attribution: loadAttribution(), honeypot: input.honeypot }),
      });
      const payload = (await response.json()) as {
        ok?: boolean;
        id?: string;
        message?: string;
        errors?: EnquiryErrors;
        confirmationEmail?: "sent" | "not-configured" | "failed";
        teamEmail?: "sent" | "not-configured" | "failed";
      };
      if (!response.ok || !payload.ok) {
        setStatus("error");
        setErrors(payload.errors ?? {});
        setMessage(payload.message ?? "The enquiry could not be sent. Please try WhatsApp.");
        return;
      }
      setStatus("sent");
      setReference(payload.id ?? "");
      setConfirmationEmail(payload.confirmationEmail ?? "");
      setTeamEmail(payload.teamEmail ?? "");
      track("lead_submitted", trackingFields("medical-tourism"));
    } catch {
      setStatus("error");
      setMessage("The enquiry could not be sent. Please try WhatsApp.");
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-[20px] border border-line bg-white p-6" role="status">
        <h3 className="font-display text-2xl font-semibold text-navy">Enquiry received</h3>
        <p className="mt-3 text-sm leading-6 text-muted">
          {confirmationEmail === "sent"
            ? "A confirmation email has been sent from info@baridigitaltech.com to the address you entered."
            : "The coordination team can reply using the contact details you provided."}{" "}
          This confirmation is not a booking with a doctor and not a medical appointment.
        </p>
        {confirmationEmail === "sent" && teamEmail === "sent" ? (
          <p className="mt-3 text-sm leading-6 text-muted">The coordination team has also received this enquiry by email.</p>
        ) : null}
        {confirmationEmail && confirmationEmail !== "sent" ? (
          <p className="mt-3 text-sm leading-6 text-muted">The confirmation email could not be sent yet. Your enquiry was still received.</p>
        ) : null}
        {reference ? <p className="mt-3 text-sm text-muted">Reference: {reference}</p> : null}
        <div className="mt-5">
          <MeetingLink location="form-success">Book a meeting</MeetingLink>
        </div>
      </div>
    );
  }

  return (
    <form className="rounded-[20px] border border-line bg-white p-5 md:p-6" onSubmit={submit} noValidate>
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass">Step {step} of 3</p>
      <h3 className="mt-2 font-display text-2xl font-semibold text-navy">Initial coordination enquiry</h3>
      <p className="mt-2 text-sm leading-6 text-muted">
        Share contact details only. Do not include diagnoses, reports, or a medical history.
      </p>

      <div className="sr-only" aria-hidden="true">
        <label>
          Company
          <input tabIndex={-1} autoComplete="off" value={input.honeypot} onChange={(event) => update("honeypot", event.target.value)} />
        </label>
      </div>

      {step === 1 ? (
        <div className="mt-5 grid gap-4">
          <Field label="Full name" error={errors.fullName}>
            <input className={fieldClass} value={input.fullName} onChange={(event) => update("fullName", event.target.value)} autoComplete="name" />
          </Field>
          <Field label="Country of residence" error={errors.country}>
            <select className={fieldClass} value={input.country} onChange={(event) => update("country", event.target.value)}>
              <option value="">Select a country</option>
              {countryOptions.map((country) => (
                <option key={country} value={country}>
                  {country}
                </option>
              ))}
            </select>
          </Field>
          {input.country === "Other" ? (
            <Field label="Country name" error={errors.countryOther}>
              <input className={fieldClass} value={input.countryOther} onChange={(event) => update("countryOther", event.target.value)} />
            </Field>
          ) : null}
          <Field label="Email" error={errors.email}>
            <input className={fieldClass} type="email" value={input.email} onChange={(event) => update("email", event.target.value)} autoComplete="email" />
          </Field>
          <Field label="WhatsApp number with country code" error={errors.whatsapp}>
            <input className={fieldClass} value={input.whatsapp} onChange={(event) => update("whatsapp", event.target.value)} placeholder="+1 416 555 0148" autoComplete="tel" />
          </Field>
        </div>
      ) : null}

      {step === 2 ? (
        <div className="mt-5 grid gap-4">
          <Field label="Treatment speciality of interest" error={errors.specialty}>
            <select className={fieldClass} value={input.specialty} onChange={(event) => update("specialty", event.target.value)}>
              <option value="">Select a speciality</option>
              {specialtyOptions.map((specialty) => (
                <option key={specialty} value={specialty}>
                  {specialty}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Preferred contact method" error={errors.contactMethod}>
            <select className={fieldClass} value={input.contactMethod} onChange={(event) => update("contactMethod", event.target.value)}>
              <option value="">Select a method</option>
              {contactMethods.map((method) => (
                <option key={method} value={method}>
                  {method}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Preferred consultation time" error={errors.preferredTime}>
            <select className={fieldClass} value={input.preferredTime} onChange={(event) => update("preferredTime", event.target.value)}>
              <option value="">Select a time</option>
              {timeOptions.map((time) => (
                <option key={time} value={time}>
                  {time}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Optional short enquiry" error={errors.enquiry}>
            <textarea
              className={`${fieldClass} min-h-28 py-3`}
              value={input.enquiry}
              maxLength={500}
              onChange={(event) => update("enquiry", event.target.value)}
              placeholder="A short note about what you want to understand. No medical records."
            />
          </Field>
        </div>
      ) : null}

      {step === 3 ? (
        <div className="mt-5 space-y-4">
          <label className="flex items-start gap-3 text-sm leading-6 text-ink">
            <input
              className="mt-1"
              type="checkbox"
              checked={input.privacyAccepted}
              onChange={(event) => update("privacyAccepted", event.target.checked)}
            />
            <span>
              I have read the <a className="font-semibold text-blue underline-offset-4 hover:underline" href="/privacy">privacy notice</a> and agree that Bari Digital may use these contact details to respond to this enquiry.
            </span>
          </label>
          {errors.privacyAccepted ? <p className="text-sm text-danger">{errors.privacyAccepted}</p> : null}
          <label className="flex items-start gap-3 text-sm leading-6 text-ink">
            <input
              className="mt-1"
              type="checkbox"
              checked={input.communicationConsent}
              onChange={(event) => update("communicationConsent", event.target.checked)}
            />
            <span>I agree to be contacted by WhatsApp, email, or phone about this enquiry. This is not consent to receive medical advice.</span>
          </label>
          {errors.communicationConsent ? <p className="text-sm text-danger">{errors.communicationConsent}</p> : null}
        </div>
      ) : null}

      {message ? <p className="mt-4 text-sm text-danger">{message}</p> : null}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        {step > 1 ? (
          <button type="button" className="min-h-12 rounded-[14px] border border-line px-5 text-sm font-semibold text-navy" onClick={() => setStep((current) => (current === 1 ? 1 : ((current - 1) as 1 | 2)))}>
            Back
          </button>
        ) : null}
        {step < 3 ? (
          <button type="button" className="min-h-12 rounded-[14px] bg-blue px-5 text-sm font-semibold text-white hover:bg-blue-dark" onClick={next}>
            Continue
          </button>
        ) : (
          <button type="submit" disabled={status === "sending"} className="min-h-12 rounded-[14px] bg-blue px-5 text-sm font-semibold text-white hover:bg-blue-dark disabled:opacity-60">
            {status === "sending" ? "Sending…" : "Send enquiry"}
          </button>
        )}
      </div>
    </form>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block text-sm font-medium text-navy">
      {label}
      {children}
      {error ? <span className="mt-1 block text-sm font-normal text-danger">{error}</span> : null}
    </label>
  );
}
