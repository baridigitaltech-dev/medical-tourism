export type PackageConfig = {
  id: string;
  category: string;
  name: string;
  description: string;
  features: string[];
  recommended?: boolean;
  /** Which Bari Digital service this package should prefill on the strategy call form. */
  service: string;
  /** Prefilled WhatsApp message for this package. The sentence is what Bari Digital receives. */
  whatsappMessage?: string;
};

export type ProofItem = {
  id: string;
  kind: "testimonial" | "case-study" | "logo" | "metric";
  title: string;
  body: string;
  /** Only items Bari Digital has verified may be shown as evidence. */
  verified: boolean;
  source?: string;
};

export type FunnelConfig = {
  slug: string;
  /** Short name used in navigation, events, and the booking form. */
  name: string;
  /** Catalog services this page is allowed to speak for. */
  services: string[];
  primaryService: string;
  seoTitle: string;
  seoDescription: string;
  /** Stable analytics id, such as website_growth. The URL slug stays separate. */
  trackingId?: string;
  /** Optional visual theme key. Existing pages keep the default palette. */
  theme?: string;
  /** When true, the system section is shown before the outcome cards. */
  solutionFirst?: boolean;
  hero: {
    eyebrow: string;
    headline: string;
    lede: string;
    note: string;
    points?: string[];
  };
  problemsTitle?: string;
  problemsLede?: string;
  problems: { title: string; body: string }[];
  outcomesTitle?: string;
  outcomes: { title: string; body: string }[];
  solution: {
    eyebrow: string;
    title: string;
    lede: string;
    /** Scope or feasibility note under the service blocks. */
    note?: string;
    journey?: string[];
    points: { title: string; body: string; label?: string; capabilities?: string[] }[];
  };
  /** Service areas a visitor can carry into the strategy-call link. */
  capabilities?: {
    title: string;
    lede: string;
    note: string;
    items: { id: string; service: string; title: string; body: string }[];
  };
  /** Proposed split of responsibilities. Not an active agreement. */
  partnership?: {
    title: string;
    lede: string;
    note: string;
    columns: { title: string; points: string[] }[];
  };
  packages: [PackageConfig, PackageConfig, PackageConfig];
  packagesTitle?: string;
  packagesLede?: string;
  packageFootnote?: string;
  /** Short line under the logo. When omitted, the page keeps the draft-scope note. */
  footerNote?: string;
  /** Illustrative product screens. Not client work. */
  showcase?: {
    title: string;
    note: string;
    items: { title: string; detail: string }[];
  };
  comparison?: {
    title: string;
    eyebrow?: string;
    note?: string;
    beforeLabel?: string;
    afterLabel?: string;
    /** Gentle motion on the future-state column. Honors reduced motion. */
    animated?: boolean;
    before: string[];
    after: string[];
  };
  processTitle?: string;
  processLede?: string;
  process: { title: string; body: string }[];
  strategyOffer?: {
    title: string;
    body: string;
    points: string[];
  };
  faqs: { question: string; answer: string }[];
  /** Leave empty until Bari Digital supplies verified evidence. */
  proof: ProofItem[];
  whatsappMessage: string;
  mockup: {
    kicker: string;
    title: string;
    rows: { label: string; value: string }[];
    variant?: "list" | "devices" | "product" | "pipeline" | "editorial" | "operations" | "partnership";
  };
  finalCta: { title: string; body: string };
  midCta: { title: string; body: string };
};

export type Attribution = {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  gclid?: string;
  fbclid?: string;
  funnel?: string;
  package?: string;
};

export const attributionKeys = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "fbclid",
  "funnel",
  "package",
] as const satisfies readonly (keyof Attribution)[];
