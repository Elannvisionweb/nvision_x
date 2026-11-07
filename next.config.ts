import path from "node:path";
import type { NextConfig } from "next";

/**
 * LOW_MEMORY_BUILD=1 — for machines that are short on RAM: build with one
 * worker process and skip Next's duplicate type pass (pair with `--webpack`).
 * Types are still checked by `npm run typecheck`. Off by default.
 */
const lowMemory = process.env.LOW_MEMORY_BUILD === "1";


const nextConfig: NextConfig = {
  output: "export",
  poweredByHeader: false,
  turbopack: {
    root: path.resolve(__dirname),
  },
  typescript: {
    ignoreBuildErrors: lowMemory,
  },
  ...(lowMemory ? { experimental: { cpus: 1 } } : {}),
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
