import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    // Serve AVIF first, WebP as the fallback, original format last.
    formats: ["image/avif", "image/webp"],
    // Next 16 only honours qualities listed here; anything else is coerced to 75.
    qualities: [75, 85],
    // These are build-time assets, so optimised variants can be cached for a year.
    minimumCacheTTL: 31_536_000,
  },
};

export default nextConfig;
