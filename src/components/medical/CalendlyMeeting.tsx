"use client";

import { useEffect, useRef, useState } from "react";
import { calendlyMeetingHref } from "@/lib/site";

type CalendlyWidget = {
  initInlineWidget: (options: { url: string; parentElement: HTMLElement }) => void;
};

const minHeight = 760;
const maxHeight = 1600;

export function CalendlyMeeting() {
  const parentRef = useRef<HTMLDivElement>(null);
  const url = calendlyMeetingHref();
  const [height, setHeight] = useState(minHeight);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== "https://calendly.com") return;
      const data = event.data as { event?: string; payload?: { height?: string } };
      if (data?.event !== "calendly.page_height") return;
      const next = Number.parseInt(data.payload?.height ?? "", 10);
      if (!Number.isFinite(next)) return;
      setHeight(Math.min(Math.max(next, minHeight), maxHeight));
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  useEffect(() => {
    const parent = parentRef.current;
    if (!parent) return;
    let cancelled = false;

    const mount = () => {
      const calendly = (window as Window & { Calendly?: CalendlyWidget }).Calendly;
      if (!calendly || cancelled) return false;
      parent.replaceChildren();
      calendly.initInlineWidget({ url, parentElement: parent });
      const frame = parent.querySelector("iframe");
      if (frame) {
        frame.style.width = "100%";
        frame.style.height = "100%";
        frame.style.border = "0";
      }
      return true;
    };

    if (mount()) {
      return () => {
        cancelled = true;
      };
    }

    const existing = document.querySelector<HTMLScriptElement>('script[data-calendly-widget="true"]');
    const script = existing ?? document.createElement("script");
    if (!existing) {
      script.src = "https://assets.calendly.com/assets/external/widget.js";
      script.async = true;
      script.dataset.calendlyWidget = "true";
      document.body.appendChild(script);
    }
    script.addEventListener("load", mount);
    return () => {
      cancelled = true;
      script.removeEventListener("load", mount);
    };
  }, [url]);

  return (
    <div
      ref={parentRef}
      className="w-full rounded-[20px] border border-line bg-white"
      style={{ height, minHeight }}
    />
  );
}
