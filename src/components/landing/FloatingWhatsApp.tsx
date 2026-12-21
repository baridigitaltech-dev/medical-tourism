"use client";

import { trackingFields } from "@/content/funnels";
import { getPublicConfig } from "@/lib/site";
import { track } from "@/lib/tracking";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/brand/WhatsAppIcon";

export function FloatingWhatsApp({ message, funnel }: { message: string; funnel?: string }) {
  const config = getPublicConfig();
  const href = buildWhatsAppUrl(config.whatsapp.number, message);
  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact Us on WhatsApp"
      className="group fixed bottom-44 right-4 z-30 inline-flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-[#05331a] shadow-[0_12px_28px_rgba(10,80,40,0.28)] md:bottom-24"
      onClick={() => {
        track("whatsapp_click", { ...trackingFields(funnel), location: "floating" });
      }}
    >
      <span className="pointer-events-none absolute right-[calc(100%+0.7rem)] hidden whitespace-nowrap rounded-full bg-navy px-3 py-1.5 text-xs font-medium text-white opacity-0 shadow-lg group-hover:opacity-100 group-focus-visible:opacity-100 md:block">
        Contact Us on WhatsApp
      </span>
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
