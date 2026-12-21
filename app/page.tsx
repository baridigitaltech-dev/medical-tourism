import type { Metadata } from "next";
import { MedicalPage } from "@/components/medical/MedicalPage";
import { medicalSeo } from "@/content/medical";
import { getPublicConfig } from "@/lib/site";

export function generateMetadata(): Metadata {
  const base = getPublicConfig().siteUrl.url;
  return {
    title: medicalSeo.title,
    description: medicalSeo.description,
    alternates: base ? { canonical: base } : undefined,
    openGraph: {
      title: medicalSeo.title,
      description: medicalSeo.description,
      url: base || undefined,
      siteName: "Bari Digital",
      type: "website",
      images: [{ url: "/medical/coordination.jpg", alt: "Illustrative consultation setting, not a hospital or patient" }],
    },
  };
}

export default function Page() {
  const email = getPublicConfig().contactEmail;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "International medical tourism coordination",
    serviceType: "Healthcare coordination",
    description: medicalSeo.description,
    provider: {
      "@type": "Organization",
      name: "Bari Digital",
      email,
      address: { "@type": "PostalAddress", addressLocality: "Kolkata", addressCountry: "IN" },
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <MedicalPage />
    </>
  );
}
