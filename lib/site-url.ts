/**
 * The public site URL, from NEXT_PUBLIC_SITE_URL (e.g. https://nvisionx.elannvision.org).
 * Falls back to the Vercel deployment URL when available, or the production
 * domain so canonical links, Open Graph images, sitemap.xml, and robots.txt
 * always emit valid absolute URLs.
 */
const DEFAULT_SITE_URL = "https://nvisionx.elannvision.org";

export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
  return vercel ? `https://${vercel}` : DEFAULT_SITE_URL;
}
