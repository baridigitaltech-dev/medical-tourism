"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { brand } from "@/lib/site";
import { ConsultLink } from "@/components/medical/ConsultLink";
import { MeetingLink } from "@/components/medical/MeetingLink";

const links = [
  { href: "#overview", label: "Overview" },
  { href: "#services", label: "Services" },
  { href: "#journey", label: "Journey" },
  { href: "#markets", label: "Markets" },
  { href: "#meeting", label: "Meeting" },
  { href: "#faq", label: "FAQ" },
];

export function MedicalHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-[background-color,box-shadow,border-color] duration-300 motion-reduce:transition-none ${
        scrolled ? "border-line bg-paper/95 shadow-[0_8px_24px_rgba(11,31,51,0.05)] backdrop-blur" : "border-transparent bg-paper"
      }`}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between gap-4 px-5">
        <a href="#overview" className="flex items-center gap-2.5" aria-label="Bari Digital">
          <Image src={brand.logo.src} alt="" width={brand.logo.width} height={brand.logo.height} priority className="h-11 w-auto" />
          <span className="font-display text-[1.05rem] font-semibold tracking-tight text-navy">Bari Digital</span>
        </a>
        <nav aria-label="Page" className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="rounded-full px-3 py-2 text-sm font-medium text-muted transition-colors hover:bg-white/70 hover:text-ink">
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-2 lg:flex">
            <MeetingLink location="header">Book a meeting</MeetingLink>
            <ConsultLink location="header">Book Your Initial Consultation</ConsultLink>
          </div>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open ? (
        <nav id="mobile-nav" aria-label="Page" className="border-t border-line bg-paper px-5 py-4 lg:hidden">
          <ul className="space-y-1">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="block rounded-xl px-3 py-3 text-base font-medium" onClick={() => setOpen(false)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <MeetingLink location="header-mobile" className="mt-3 w-full">
            Book a meeting
          </MeetingLink>
          <ConsultLink location="header-mobile" className="mt-3 w-full">
            Book Your Initial Consultation
          </ConsultLink>
        </nav>
      ) : null}
    </header>
  );
}
