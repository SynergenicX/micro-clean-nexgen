import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

/**
 * Strict CSP that still allows static prerendering.
 *
 * `script-src` has to keep `'unsafe-inline'`. An App Router page ships its RSC
 * payload as seven inline `self.__next_f.push(...)` scripts, and SRI only
 * hashes chunk *files* — so dropping `'unsafe-inline'` blocks all of them and
 * the page never hydrates (verified: the docs' SRI example omits this). The
 * only way to a hash-free strict policy is nonces, which force every request
 * to render dynamically and give up CDN caching.
 *
 * That trade is safe here because there is no injection point to exploit: the
 * page is fully static with no forms, no user input, no reflected query params
 * and no third-party scripts. The directives that close the remaining vectors
 * — object-src, base-uri, form-action, frame-ancestors — are all locked down.
 *
 * `style-src` keeps `'unsafe-inline'` too: next/image writes inline style
 * attributes for fill images, and CSS injection carries no code-execution risk.
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "frame-src 'none'",
  "worker-src 'self' blob:",
  "manifest-src 'self'",
  "upgrade-insecure-requests",
].join("; ");

/** Features this site never uses; denied outright rather than left to default. */
const permissionsPolicy = [
  "accelerometer=()",
  "autoplay=()",
  "camera=()",
  "display-capture=()",
  "encrypted-media=()",
  "geolocation=()",
  "gyroscope=()",
  "magnetometer=()",
  "microphone=()",
  "midi=()",
  "payment=()",
  "usb=()",
  "xr-spatial-tracking=()",
].join(", ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: permissionsPolicy },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,

  // Stamps sha256 integrity attributes onto the emitted chunk files, so a
  // tampered or mis-served asset from a compromised CDN fails to execute.
  // Build-time only and fails loudly, so it degrades safely despite being
  // experimental — delete this block to drop it.
  experimental: {
    sri: { algorithm: "sha256" },
  },

  images: {
    // Serve AVIF first, WebP as the fallback, original format last.
    formats: ["image/avif", "image/webp"],
    // These are build-time assets, so optimised variants can be cached for a year.
    minimumCacheTTL: 31_536_000,
    // Next 16 only honours qualities listed here; anything else is coerced to 75.
    qualities: [75, 85],
    // 1280/1440 added to the defaults: the widest slot on the page is the
    // 1240px lineup image, which otherwise resolves to the 1920 candidate and
    // over-fetches by ~17% on 1448px-wide sources.
    deviceSizes: [640, 750, 828, 1080, 1200, 1280, 1440, 1920, 2048, 3840],
  },

  async headers() {
    return [
      { source: "/(.*)", headers: securityHeaders },
      {
        // Hashed, content-addressed output: safe to cache forever.
        source: "/_next/static/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
