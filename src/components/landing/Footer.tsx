import Image from "next/image";
import Link from "next/link";
import { CopyrightYear } from "@/components/landing/CopyrightYear";
import { brand, getPublicConfig } from "@/lib/site";

export function Footer({ note }: { note?: string }) {
  const email = getPublicConfig().contactEmail;
  return (
    <footer className="border-t border-line bg-paper max-md:pb-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 md:flex-row md:items-end md:justify-between">
        <div>
          <Link href="/" className="flex items-center gap-2.5" aria-label="Bari Digital home">
            <Image src={brand.logo.src} alt="" width={brand.logo.width} height={brand.logo.height} className="h-10 w-auto" />
            <span className="font-display font-semibold text-navy">Bari Digital</span>
          </Link>
          <p className="mt-3 max-w-sm text-sm leading-6 text-muted">
            {note ?? "International medical tourism coordination. Hospital names, prices, and outcomes are published only after verification and approval."}
          </p>
        </div>
        <div className="text-sm leading-6 text-muted">
          <a className="font-medium text-ink underline-offset-4 hover:underline" href={`mailto:${email}`}>
            {email}
          </a>
          <p>{brand.location}</p>
          <Link className="underline-offset-4 hover:underline" href="/privacy">
            Privacy
          </Link>
          <p className="mt-3">© <CopyrightYear /> Bari Digital</p>
        </div>
      </div>
    </footer>
  );
}
