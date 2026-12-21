import type { MetadataRoute } from "next";
import { getPublicConfig } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  const base = getPublicConfig().siteUrl.url;
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: base ? new URL("/sitemap.xml", base).toString() : undefined,
  };
}
