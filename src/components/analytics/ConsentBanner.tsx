"use client";

import { useEffect, useSyncExternalStore } from "react";
import { getPublicConfig } from "@/lib/site";
import { hasAnalyticsConsent, setAnalyticsConsent } from "@/lib/tracking";

function subscribe(onStoreChange: () => void) {
  window.addEventListener("bd-consent-change", onStoreChange);
  return () => window.removeEventListener("bd-consent-change", onStoreChange);
}

function bannerSnapshot() {
  try {
    const choice = window.localStorage.getItem("bd_analytics_consent");
    return choice !== "granted" && choice !== "denied";
  } catch {
    return false;
  }
}

export function ConsentBanner() {
  const config = getPublicConfig();
  const analyticsConfigured = Boolean(config.ga4Id || config.pixelId);
  const needsChoice = useSyncExternalStore(subscribe, bannerSnapshot, () => false);
  const visible = analyticsConfigured && needsChoice;
  if (!visible) return null;

  return (
    <div
      className="fixed inset-x-3 bottom-24 z-40 mx-auto max-w-3xl rounded-2xl border border-[#e7a8c4] bg-white p-4 shadow-[0_16px_40px_rgba(74,24,48,0.16)] md:bottom-6"
      role="dialog"
      aria-labelledby="analytics-consent-title"
      aria-describedby="analytics-consent-copy"
    >
      <p id="analytics-consent-title" className="text-base font-semibold text-[#4a1830]">
        Allow analytics?
      </p>
      <p id="analytics-consent-copy" className="mt-2 text-sm leading-6 text-[#4a1830]">
        Analytics stays off until you choose. Allow it if you want Bari Digital to see which pages are useful. Decline and the enquiry form and WhatsApp still work. Treatment details are not sent to analytics.
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          className="min-h-11 rounded-[12px] bg-[#be185d] px-4 text-sm font-semibold text-white"
          onClick={() => setAnalyticsConsent("granted")}
        >
          Allow analytics
        </button>
        <button
          type="button"
          className="min-h-11 rounded-[12px] border border-[#be185d] bg-white px-4 text-sm font-semibold text-[#4a1830]"
          onClick={() => setAnalyticsConsent("denied")}
        >
          Decline analytics
        </button>
      </div>
    </div>
  );
}

export function AnalyticsScripts() {
  const config = getPublicConfig();
  const allowed = useSyncExternalStore(subscribe, hasAnalyticsConsent, () => false);

  useEffect(() => {
    if (!allowed) return;
    if (config.ga4Id && !document.getElementById("bd-ga4")) {
      const loader = document.createElement("script");
      loader.id = "bd-ga4";
      loader.async = true;
      loader.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(config.ga4Id)}`;
      document.head.appendChild(loader);
      const inline = document.createElement("script");
      inline.id = "bd-ga4-inline";
      inline.text = `window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments);};gtag('js',new Date());gtag('config',${JSON.stringify(config.ga4Id)},{anonymize_ip:true});`;
      document.head.appendChild(inline);
    }
    if (config.pixelId && !document.getElementById("bd-pixel")) {
      const inline = document.createElement("script");
      inline.id = "bd-pixel";
      inline.text = `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init',${JSON.stringify(config.pixelId)});`;
      document.head.appendChild(inline);
    }
  }, [allowed, config.ga4Id, config.pixelId]);

  return null;
}
