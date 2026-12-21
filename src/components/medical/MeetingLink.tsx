"use client";

import { trackingFields } from "@/content/funnels";
import { calendlyMeetingHref } from "@/lib/site";
import { track } from "@/lib/tracking";

export function MeetingLink({
  location,
  children,
  className,
}: {
  location: string;
  children: React.ReactNode;
  className?: string;
}) {
  const base =
    "inline-flex min-h-12 items-center justify-center rounded-[14px] border border-blue bg-white px-5 text-sm font-semibold text-blue";
  const classes = className ? `${base} ${className}` : base;

  return (
    <a
      href={calendlyMeetingHref()}
      target="_blank"
      rel="noopener noreferrer"
      className={classes}
      onClick={() => {
        const fields = { ...trackingFields("medical-tourism"), location };
        track("strategy_call_cta_click", fields);
        track("booking_started", fields);
      }}
    >
      {children}
    </a>
  );
}
