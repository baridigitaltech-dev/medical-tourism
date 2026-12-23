"use client";

import { useEffect } from "react";
import { captureAttributionFromLocation } from "@/lib/attribution";
import { trackingFields } from "@/content/funnels";
import { track, type TrackingEvent } from "@/lib/tracking";

export function PageEvents({
  event,
  funnel,
  packageId,
}: {
  event: Extract<TrackingEvent, "landing_page_view" | "booking_started">;
  funnel?: string;
  packageId?: string;
}) {
  useEffect(() => {
    const attribution = captureAttributionFromLocation(window.location.search, {
      funnel,
      package: packageId,
    });
    const storageKey = `bd_sent_${event}_${funnel ?? "none"}_${packageId ?? attribution.package ?? "none"}`;
    if (window.sessionStorage.getItem(storageKey) === "1") return;
    const result = track(event, { ...trackingFields(funnel), package: packageId ?? attribution.package ?? "" });
    if (result.sent) window.sessionStorage.setItem(storageKey, "1");
  }, [event, funnel, packageId]);

  return null;
}
