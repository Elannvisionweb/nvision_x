/**
 * The public site URL, from NEXT_PUBLIC_SITE_URL (e.g. https://nvisionx.example).
 * Falls back to the Vercel deployment URL when available. Returns null when
 * unknown, in which case absolute-URL features (sitemap entries) are skipped.
 */
export function getSiteUrl(): string | null {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
  return vercel ? `https://${vercel}` : null;
}
