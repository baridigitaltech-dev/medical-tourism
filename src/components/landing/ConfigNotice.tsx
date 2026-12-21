import { getPublicConfig } from "@/lib/site";

export function ConfigNotice() {
  const config = getPublicConfig();
  if (config.isProduction) return null;

  const notes: string[] = [];
  if (config.whatsapp.source !== "env") {
    notes.push(
      "NEXT_PUBLIC_WHATSAPP_E164 is not set. Local preview is using the WhatsApp number already published on the existing Bari Digital site. Production builds will hide WhatsApp until the variable is set.",
    );
  }
  if (config.siteUrl.source !== "env") {
    notes.push(
      "NEXT_PUBLIC_SITE_URL is not set. Canonical and Open Graph URLs are using the local development address.",
    );
  }
  if (!config.ga4Id && !config.pixelId) {
    notes.push(
      "Analytics is off. Set NEXT_PUBLIC_GA4_MEASUREMENT_ID or NEXT_PUBLIC_META_PIXEL_ID, then accept the consent banner, before events are forwarded.",
    );
  }

  if (notes.length === 0) return null;

  return (
    <div className="border-b border-[#ead9a4] bg-[#fff8e8] text-[#5c4814]">
      <div className="mx-auto max-w-6xl px-5 py-3 text-sm leading-6">
        <p className="font-semibold">Development configuration</p>
        <ul className="mt-1 list-disc space-y-1 pl-5">
          {notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
