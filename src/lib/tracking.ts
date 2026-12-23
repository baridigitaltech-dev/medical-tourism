import { loadAttribution } from "./attribution";
import { resolveGa4Id, resolveMetaPixelId } from "./site";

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
  }
}

const blockedPixelKeys = new Set([
  "enquiry",
  "specialty",
  "email",
  "whatsapp",
  "phone",
  "note",
  "message",
  "treatment",
  "fullName",
  "full_name",
  "country",
]);

/**
 * A confirmed booking event is allowed only when a booking provider has
 * confirmed it. A button click or a thank-you page visit is not confirmation.
 */
export function canTrackBookingConfirmed(input: { providerConfirmed?: boolean }) {
  return input.providerConfirmed === true;
}

/** Keep contact details and treatment notes out of Meta event payloads. */
export function pixelPayload(params: TrackingParams) {
  const clean: TrackingParams = {};
  for (const [key, value] of Object.entries(params)) {
    if (blockedPixelKeys.has(key)) continue;
    if (value === undefined || value === "") continue;
    clean[key] = value;
  }
  return clean;
}

function sendMetaEvent(name: TrackingEvent, params: TrackingParams) {
  if (typeof window.fbq !== "function") return;
  const payload = pixelPayload(params);

  // The base pixel already sends PageView.
  if (name === "landing_page_view") return;

  if (name === "lead_submitted") {
    window.fbq("track", "Lead", payload);
    return;
  }
  if (name === "booking_confirmed") {
    window.fbq("track", "Schedule", payload);
    return;
  }
  if (name === "whatsapp_click" || name === "strategy_call_cta_click") {
    window.fbq("track", "Contact", payload);
    return;
  }
  if (name === "package_selected") {
    window.fbq("track", "ViewContent", {
      ...payload,
      content_name: String(payload.package || payload.funnel || "package"),
    });
    return;
  }

  window.fbq("trackCustom", name, payload);
}

export function track(name: TrackingEvent, params: TrackingParams = {}, options?: { providerConfirmed?: boolean }) {
  if (typeof window === "undefined") return { sent: false, reason: "server" as const };
  if (name === "booking_confirmed" && !canTrackBookingConfirmed(options ?? {})) {
    return { sent: false, reason: "unconfirmed-booking" as const };
  }

  const ga4Id = resolveGa4Id(process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID);
  const pixelId = resolveMetaPixelId(process.env.NEXT_PUBLIC_META_PIXEL_ID);
  const payload: TrackingParams = { ...loadAttribution(), ...params };
  const entry: DataLayerEvent = { name, params: payload, at: Date.now() };
  window.__bdEvents = window.__bdEvents ?? [];
  window.__bdEvents.push(entry);

  if (ga4Id && typeof window.gtag === "function") {
    window.gtag("event", name, payload);
  }
  if (pixelId) sendMetaEvent(name, payload);
  return { sent: true, reason: "ok" as const, forwarded: { ga4: Boolean(ga4Id), meta: Boolean(pixelId) } };
}
