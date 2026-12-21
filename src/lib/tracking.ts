import { loadAttribution } from "./attribution";
import { resolveGa4Id } from "./site";

export const trackingEvents = [
  "landing_page_view",
  "strategy_call_cta_click",
  "package_selected",
  "whatsapp_click",
  "qualification_form_start",
  "lead_submitted",
  "booking_started",
  "booking_confirmed",
] as const;

export type TrackingEvent = (typeof trackingEvents)[number];

export type TrackingParams = Record<string, string | boolean | undefined>;

type DataLayerEvent = {
  name: TrackingEvent;
  params: TrackingParams;
  at: number;
};

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    __bdEvents?: DataLayerEvent[];
    __bdConsent?: "granted" | "denied";
  }
}

const consentKey = "bd_analytics_consent";

export function hasAnalyticsConsent() {
  if (typeof window === "undefined") return false;
  if (window.__bdConsent === "granted") return true;
  try {
    return window.localStorage.getItem(consentKey) === "granted";
  } catch {
    return false;
  }
}

export function setAnalyticsConsent(value: "granted" | "denied") {
  window.__bdConsent = value;
  try {
    window.localStorage.setItem(consentKey, value);
  } catch {
    /* Storage can be blocked. The in-memory flag still covers this page view. */
  }
  window.dispatchEvent(new Event("bd-consent-change"));
}

/**
 * A confirmed booking event is allowed only when a booking provider has
 * confirmed it. A button click or a thank-you page visit is not confirmation.
 */
export function canTrackBookingConfirmed(input: { providerConfirmed?: boolean }) {
  return input.providerConfirmed === true;
}

export function track(name: TrackingEvent, params: TrackingParams = {}, options?: { providerConfirmed?: boolean }) {
  if (typeof window === "undefined") return { sent: false, reason: "server" as const };
  if (name === "booking_confirmed" && !canTrackBookingConfirmed(options ?? {})) {
    return { sent: false, reason: "unconfirmed-booking" as const };
  }
  if (!hasAnalyticsConsent()) {
    return { sent: false, reason: "no-consent" as const };
  }

  const ga4Id = resolveGa4Id(process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID);
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim();
  const payload: TrackingParams = { ...loadAttribution(), ...params };
  const entry: DataLayerEvent = { name, params: payload, at: Date.now() };
  window.__bdEvents = window.__bdEvents ?? [];
  window.__bdEvents.push(entry);

  if (ga4Id && typeof window.gtag === "function") {
    window.gtag("event", name, payload);
  }
  if (pixelId && typeof window.fbq === "function") {
    if (name === "lead_submitted") window.fbq("track", "Lead", payload);
    else window.fbq("trackCustom", name, payload);
  }
  return { sent: true, reason: "ok" as const, forwarded: { ga4: Boolean(ga4Id), meta: Boolean(pixelId) } };
}
