import type { MetadataRoute } from "next";
import { hasPublicUrl, site } from "@/content/site";

/** Indexing stays off until NEXT_PUBLIC_SITE_URL is set for the live domain. */
export default function robots(): MetadataRoute.Robots {
  if (!hasPublicUrl) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${site.url}/sitemap.xml`, host: site.url };
}
