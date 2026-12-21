"use client";

import { useEffect, useState } from "react";
import { trackingFields } from "@/content/funnels";
import { track } from "@/lib/tracking";

const primaryClass =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-[14px] bg-blue px-5 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(15,118,110,0.22)] transition motion-safe:hover:-translate-y-0.5 hover:bg-blue-dark";

export function ConsultLink({
  location,
  children,
  className,
}: {
  location: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      href="#enquiry"
      className={className ? `${primaryClass} ${className}` : primaryClass}
      onClick={() => {
        track("strategy_call_cta_click", { ...trackingFields("medical-tourism"), location });
      }}
    >
      {children}
    </a>
  );
}

export function StickyConsult() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("overview");
    const onScroll = () => {
      if (!hero) {
        setVisible(window.scrollY > 520);
        return;
      }
      setVisible(hero.getBoundingClientRect().bottom < 64);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper/95 p-3 shadow-[0_-10px_30px_rgba(11,31,51,0.06)] backdrop-blur transition duration-300 motion-reduce:transition-none md:hidden ${
        visible ? "translate-y-0" : "pointer-events-none translate-y-full"
      }`}
      inert={visible ? undefined : true}
    >
      <ConsultLink location="sticky-mobile" className="w-full">
        Book Your Initial Consultation
      </ConsultLink>
    </div>
  );
}
