import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { AnalyticsScripts } from "@/components/analytics/ConsentBanner";
import { getPublicConfig } from "@/lib/site";
import "./globals.css";

const plus = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const publicConfig = getPublicConfig();
const siteUrl = publicConfig.siteUrl.url;
const pixelId = publicConfig.pixelId;

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: { default: "Bari Digital", template: "%s" },
  icons: { icon: "/brand/logo.png" },
  openGraph: {
    siteName: "Bari Digital",
    type: "website",
    images: [{ url: "/brand/logo.png", alt: "Bari Digital logo" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#fff1f6",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${plus.variable} ${inter.variable} h-full antialiased`} data-theme="medical-tourism">
      <body className="min-h-full">
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
        {pixelId ? (
          <noscript>
            <img
              height="1"
              width="1"
              alt=""
              src={`https://www.facebook.com/tr?id=${pixelId}&ev=PageView&noscript=1`}
            />
          </noscript>
        ) : null}
        <AnalyticsScripts />
      </body>
    </html>
  );
}
