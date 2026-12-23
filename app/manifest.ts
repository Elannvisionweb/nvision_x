import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} — ${site.summit}`,
    short_name: site.brand,
    description: site.description,
    start_url: "/",
    display: "browser",
    background_color: "#0c0c10",
    theme_color: "#0c0c10",
    icons: [
      { src: "/favicon.svg?v=2", sizes: "any", type: "image/svg+xml" },
      { src: "/favicon-48.png?v=2", sizes: "48x48", type: "image/png" },
      { src: "/favicon-192.png?v=2", sizes: "192x192", type: "image/png" },
      { src: "/favicon-512.png?v=2", sizes: "512x512", type: "image/png" },
      { src: "/apple-touch-icon.png?v=2", sizes: "180x180", type: "image/png" },
    ],
  };
}
