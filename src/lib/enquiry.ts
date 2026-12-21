import { contactMethods, countryOptions, specialtyOptions, timeOptions } from "../content/medical";
import type { Attribution } from "./types";

export type EnquiryInput = {
  fullName: string;
  country: string;
  countryOther: string;
  email: string;
  whatsapp: string;
  specialty: string;
  contactMethod: string;
  preferredTime: string;
  enquiry: string;
  privacyAccepted: boolean;
  communicationConsent: boolean;
  honeypot: string;
  attribution: Attribution;
};

export type EnquiryErrors = Partial<Record<keyof EnquiryInput, string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function emptyEnquiry(partial?: Partial<EnquiryInput>): EnquiryInput {
  return {
    fullName: "",
    country: "",
    countryOther: "",
    email: "",
    whatsapp: "",
    specialty: "",
    contactMethod: "",
    preferredTime: "",
    enquiry: "",
    privacyAccepted: false,
    communicationConsent: false,
    honeypot: "",
    attribution: {},
    ...partial,
  };
}

export function normalizeWhatsApp(value: string) {
  return value.replace(/[^\d+]/g, "");
}

export function validateEnquiryStep(step: 1 | 2 | 3, input: EnquiryInput): EnquiryErrors {
  if (step === 1) return validateContact(input);
  if (step === 2) return validateInterest(input);
  return validateConsent(input);
}

export function validateEnquiry(input: EnquiryInput): { ok: true; data: EnquiryInput } | { ok: false; errors: EnquiryErrors } {
  const errors = {
    ...validateContact(input),
    ...validateInterest(input),
    ...validateConsent(input),
  };
  if (Object.keys(errors).length > 0) return { ok: false, errors };
  const country = input.country === "Other" ? input.countryOther.trim() : input.country;
  return {
    ok: true,
    data: {
      ...input,
      fullName: input.fullName.trim(),
      email: input.email.trim().toLowerCase(),
      country,
      countryOther: input.country === "Other" ? input.countryOther.trim() : "",
      whatsapp: normalizeWhatsApp(input.whatsapp),
      enquiry: input.enquiry.trim(),
      attribution: sanitizeAttribution(input.attribution),
    },
  };
}

function validateContact(input: EnquiryInput): EnquiryErrors {
  const errors: EnquiryErrors = {};
  if (input.fullName.trim().length < 2) errors.fullName = "Enter your full name.";
  if (!countryOptions.includes(input.country as (typeof countryOptions)[number])) {
    errors.country = "Choose your country of residence.";
  }
  if (input.country === "Other" && input.countryOther.trim().length < 2) {
    errors.countryOther = "Enter your country of residence.";
  }
  if (!emailPattern.test(input.email.trim())) errors.email = "Enter a valid email address.";
  const phone = normalizeWhatsApp(input.whatsapp);
  if (!/^\+?[1-9]\d{7,14}$/.test(phone)) {
    errors.whatsapp = "Enter a WhatsApp number with country code.";
  }
  return errors;
}

function validateInterest(input: EnquiryInput): EnquiryErrors {
  const errors: EnquiryErrors = {};
  if (!specialtyOptions.includes(input.specialty as (typeof specialtyOptions)[number])) {
    errors.specialty = "Choose the speciality you want to explore.";
  }
  if (!contactMethods.includes(input.contactMethod as (typeof contactMethods)[number])) {
    errors.contactMethod = "Choose how you prefer to be contacted.";
  }
  if (!timeOptions.includes(input.preferredTime as (typeof timeOptions)[number])) {
    errors.preferredTime = "Choose a preferred time for the coordination conversation.";
  }
  if (input.enquiry.trim().length > 500) {
    errors.enquiry = "Keep the optional note under 500 characters, and do not include medical records.";
  }
  return errors;
}

function validateConsent(input: EnquiryInput): EnquiryErrors {
  const errors: EnquiryErrors = {};
  if (!input.privacyAccepted) errors.privacyAccepted = "Please accept the privacy notice to send this enquiry.";
  if (!input.communicationConsent) {
    errors.communicationConsent = "Please agree to be contacted about this enquiry.";
  }
  return errors;
}

/** Keep campaign fields only. Treatment details must not travel in attribution. */
function sanitizeAttribution(attribution: Attribution | undefined): Attribution {
  const clean: Attribution = {};
  if (!attribution) return clean;
  const keys = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid", "funnel"] as const;
  for (const key of keys) {
    const value = attribution[key]?.trim();
    if (value) clean[key] = value.slice(0, 180);
  }
  return clean;
}
