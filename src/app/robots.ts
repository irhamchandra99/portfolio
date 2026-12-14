import type { MetadataRoute } from "next";
import { hasProductionUrl, siteUrl } from "@/content/site";

/**
 * Allows crawling only when a production origin is configured, so a build made
 * without SITE_URL (or outside Vercel) is never indexed under a localhost canonical.
 */
export default function robots(): MetadataRoute.Robots {
  if (!hasProductionUrl) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
