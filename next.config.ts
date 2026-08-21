import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

/**
 * Strict CSP that still allows static prerendering.
 *
 * `script-src` has to keep `'unsafe-inline'`. An App Router page ships its RSC
 * payload as inline `self.__next_f.push(...)` scripts, so dropping
 * `'unsafe-inline'` blocks all of them and the page never hydrates (verified).
 * The only hash-free strict policy is nonce-based, which forces every request
 * to render dynamically and gives up CDN caching.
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

  // No experimental flags on purpose. `experimental.sri` was tried and dropped:
  // Subresource Integrity exists to protect *third-party* subresources, and
  // every chunk here is first-party and same-origin, served by the same host as
  // the HTML that declares the hashes — anyone able to tamper with a chunk can
  // rewrite its integrity attribute just as easily. It also did not buy a
  // stricter CSP, since the inline RSC payload forces 'unsafe-inline' either
  // way. All it left behind was an experimental-flag upgrade risk.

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

  // No Cache-Control entry for /_next/static: Next already serves those
  // content-hashed assets as `public, max-age=31536000, immutable` in
  // production, and overriding it applies in development too — which would
  // pin dev chunks in the browser cache for a year and serve stale code.
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
};

export default nextConfig;
