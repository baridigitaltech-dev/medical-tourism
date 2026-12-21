"use client";

import Image from "next/image";
import Link from "next/link";
import { brand } from "@/lib/site";

export function Header({ showCta = true }: { mode: "landing" | "minimal"; funnel?: string; showCta?: boolean }) {
  return (
    <header className="border-b border-line bg-paper">
      <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between px-5">
        <Link href="/" className="flex items-center gap-2.5" aria-label="Bari Digital">
          <Image src={brand.logo.src} alt="" width={brand.logo.width} height={brand.logo.height} className="h-11 w-auto" />
          <span className="font-display text-[1.05rem] font-semibold tracking-tight text-navy">Bari Digital</span>
        </Link>
        {showCta ? (
          <Link href="/#enquiry" className="hidden min-h-12 items-center rounded-[14px] bg-blue px-5 text-sm font-semibold text-white sm:inline-flex">
            Book Your Initial Consultation
          </Link>
        ) : null}
      </div>
    </header>
  );
}
