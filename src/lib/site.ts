/**
 * Business facts below are taken from the existing Bari Digital Tech website
 * and logo artwork already used by Bari Digital. They are not invented here.
 *
 * - WhatsApp: wa.me/918100452294
 * - Email: info@baridigitaltech.com
 * - Location line: Kolkata, India
 *
 * Override any of them with environment variables. If the WhatsApp number is
 * missing in production, WhatsApp buttons stay disabled.
 */

export const publishedWhatsAppE164 = "918100452294";
/** Public GA4 measurement ID supplied for this site. Not a secret. */
export const publishedGa4MeasurementId = "G-0YDQNQ3LS9";
/** Public Meta Pixel ID supplied for Bari Digital landing pages. Not a secret. */
export const publishedMetaPixelId = "2242186796673528";
export const publishedEmail = "info@baridigitaltech.com";

export const brand = {
  name: "Bari Digital",
  location: "Kolkata, India",
  logo: {
    src: "/brand/logo.png",
    width: 307,
    height: 183,
  },
} as const;

export const scopeNotice =
  "These package scopes are drafts for the strategy call. Bari Digital confirms deliverables in a written proposal. Nothing on this page is a fixed timeline or a performance promise.";

export function digitsOnly(value: string | undefined | null) {
  return (value ?? "").replace(/\D/g, "");
}

export function isValidWhatsAppNumber(value: string) {
  return /^[1-9]\d{7,14}$/.test(value);
}

export type WhatsAppResolution = {
  number: string | null;
  source: "env" | "published-fallback" | "missing";
};

export function resolveWhatsAppNumber(
  envValue: string | undefined,
  nodeEnv: string | undefined,
): WhatsAppResolution {
  const fromEnv = digitsOnly(envValue);
  if (isValidWhatsAppNumber(fromEnv)) {
    return { number: fromEnv, source: "env" };
  }
  if (nodeEnv !== "production") {
    return { number: publishedWhatsAppE164, source: "published-fallback" };
  }
  return { number: null, source: "missing" };
}

export function resolveSiteUrl(envValue: string | undefined, nodeEnv: string | undefined) {
  const trimmed = (envValue ?? "").trim().replace(/\/$/, "");
  if (trimmed) return { url: trimmed, source: "env" as const };
  if (nodeEnv !== "production") {
    return { url: "http://localhost:3000", source: "dev-fallback" as const };
  }
  return { url: null, source: "missing" as const };
}

export function resolveGa4Id(envValue: string | undefined) {
  const trimmed = (envValue ?? "").trim();
  if (/^G-[A-Z0-9]+$/i.test(trimmed)) return trimmed;
  return publishedGa4MeasurementId;
}

export function resolveMetaPixelId(envValue: string | undefined) {
  const trimmed = (envValue ?? "").trim();
  if (/^\d{5,20}$/.test(trimmed)) return trimmed;
  return publishedMetaPixelId;
}

export function getPublicConfig() {
  return {
    whatsapp: resolveWhatsAppNumber(
      process.env.NEXT_PUBLIC_WHATSAPP_E164,
      process.env.NODE_ENV,
    ),
    siteUrl: resolveSiteUrl(process.env.NEXT_PUBLIC_SITE_URL, process.env.NODE_ENV),
    ga4Id: resolveGa4Id(process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID),
    pixelId: resolveMetaPixelId(process.env.NEXT_PUBLIC_META_PIXEL_ID),
    contactEmail: (process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "").trim() || publishedEmail,
    isProduction: process.env.NODE_ENV === "production",
  };
}

export const calendlyStrategyCallUrl = "https://calendly.com/bari-digitaltech/30min";

export function calendlyMeetingHref() {
  const url = new URL(calendlyStrategyCallUrl);
  url.searchParams.set("utm_source", "bari-digital");
  url.searchParams.set("utm_medium", "meeting");
  url.searchParams.set("utm_campaign", "medical-tourism");
  return url.toString();
}

export function strategyCallHref(funnel?: string, packageId?: string) {
  const url = new URL(calendlyStrategyCallUrl);
  url.searchParams.set("utm_source", "bari-digital");
  url.searchParams.set("utm_medium", "strategy-call");
  if (funnel) url.searchParams.set("utm_campaign", funnel);
  if (packageId) url.searchParams.set("utm_content", packageId);
  return url.toString();
}

export function bookHref(funnel?: string, packageId?: string) {
  const params = new URLSearchParams();
  if (funnel) params.set("funnel", funnel);
  if (packageId) params.set("package", packageId);
  const query = params.toString();
  return query ? `/book?${query}` : "/book";
}
