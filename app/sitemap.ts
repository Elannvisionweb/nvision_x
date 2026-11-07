import type { MetadataRoute } from "next";
import { legal } from "@/content/legal";
import { getSiteUrl } from "@/lib/site-url";

/**
 * Sitemap entries need absolute URLs, so they are listed only once the public
 * address is known (NEXT_PUBLIC_SITE_URL). Draft legal pages are left out.
 */
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  if (!siteUrl) return [];

  const pages: MetadataRoute.Sitemap = [{ url: `${siteUrl}/`, changeFrequency: "weekly", priority: 1 }];
  for (const [path, doc] of Object.entries(legal)) {
    if (doc.status === "approved") pages.push({ url: `${siteUrl}/${path}`, changeFrequency: "yearly", priority: 0.2 });
  }
  return pages;
}
