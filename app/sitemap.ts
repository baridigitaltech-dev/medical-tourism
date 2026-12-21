import type { MetadataRoute } from "next";
import { getPublicConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getPublicConfig().siteUrl.url;
  if (!base) return [];
  return ["/", "/privacy"].map((path) => ({ url: new URL(path, base).toString() }));
}
