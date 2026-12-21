"use client";

import { loadAttribution } from "@/lib/attribution";
import { trackingFields } from "@/content/funnels";
import { getPublicConfig, strategyCallHref } from "@/lib/site";
import { track } from "@/lib/tracking";
import { buildWhatsAppUrl, withAttributionNote } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/brand/WhatsAppIcon";

const primaryClass =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-[14px] bg-blue px-5 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(20,84,200,0.28)] transition motion-safe:hover:-translate-y-0.5 hover:bg-blue-dark";
const secondaryClass =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-[14px] border border-[#b7e7c8] bg-white px-5 text-sm font-semibold text-[#075c32] transition motion-safe:hover:-translate-y-0.5 hover:bg-[#f3fff7]";
const outlineClass =
  "inline-flex min-h-12 w-full items-center justify-between rounded-[14px] border border-[#c9d7ee] bg-white px-4 text-sm font-semibold text-blue transition hover:border-blue hover:bg-blue-soft";

export function BookLink({
  funnel,
  packageId,
  serviceId,
  location,
  children,
  className,
  variant = "primary",
}: {
  funnel?: string;
  packageId?: string;
  /** Carries a service into the strategy-call link, the same way a package is carried. */
  serviceId?: string;
  location: string;
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "outline";
}) {
  const selected = packageId ?? serviceId;
  const href = strategyCallHref(funnel, selected);
  const base = variant === "outline" ? outlineClass : primaryClass;
  const classes = className ? `${base} ${className}` : base;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={classes}
      onClick={() => {
        const fields = { ...trackingFields(funnel), package: selected ?? "", service: serviceId ?? "", location };
        track("strategy_call_cta_click", fields);
        track("booking_started", fields);
        if (selected) {
          track("package_selected", fields);
        }
      }}
    >
      {children}
    </a>
  );
}

export function WhatsAppLink({
  message,
  funnel,
  packageName,
  location,
  children,
  className,
  showIcon = true,
  exactMessage = false,
}: {
  message: string;
  funnel?: string;
  packageName?: string;
  location: string;
  children: React.ReactNode;
  className?: string;
  showIcon?: boolean;
  /** When true, WhatsApp opens with this sentence only. */
  exactMessage?: boolean;
}) {
  const config = getPublicConfig();
  const href = buildWhatsAppUrl(config.whatsapp.number, message);

  if (!href) {
    if (config.isProduction) return null;
    return (
      <button
        type="button"
        disabled
        className={className ?? secondaryClass}
        title="Set NEXT_PUBLIC_WHATSAPP_E164 to enable WhatsApp."
      >
        WhatsApp is not configured
      </button>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className ?? secondaryClass}
      aria-label="Contact Us on WhatsApp"
      onClick={(event) => {
        const attribution = loadAttribution();
        const enriched = buildWhatsAppUrl(
          config.whatsapp.number,
          exactMessage ? message : withAttributionNote(message, attribution.utm_source, funnel, packageName),
        );
        track("whatsapp_click", { ...trackingFields(funnel), location, package: packageName ?? "" });
        if (enriched && enriched !== href) {
          event.preventDefault();
          window.open(enriched, "_blank", "noopener,noreferrer");
        }
      }}
    >
      {showIcon ? <WhatsAppIcon className="h-5 w-5 text-whatsapp" /> : null}
      {children}
    </a>
  );
}

export { primaryClass };
