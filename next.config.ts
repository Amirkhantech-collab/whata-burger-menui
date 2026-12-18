import type { NextConfig } from "next";

// Security headers applied to every response (Phase 6B-5; dev exception
// added in Phase 7). Rationale and the deployment-only HSTS step are
// documented in docs/security/security-headers.md. Notes on the CSP: this
// site loads no external subresources (system fonts, no third-party
// scripts; images are same-origin); script-src keeps 'unsafe-inline'
// because Next.js static prerendering inlines its flight-data scripts — a
// nonce policy would force dynamic rendering and break the approved Cache
// Components architecture.
//
// Development exception (Phase 7, Issue A): React's development build and
// Turbopack's dev tooling evaluate code at runtime, so the browser blocks
// them unless script-src allows 'unsafe-eval' — that was the reported
// "eval() is not supported in this environment" console error. The token
// is added ONLY when this config is loaded by `next dev`
// (NODE_ENV=development). Production builds and `next start` never see it;
// the regression test asserts the production policy stays eval-free, and
// check:headers verifies the served production response.
const IS_DEV = process.env.NODE_ENV === "development";
const SCRIPT_SRC = IS_DEV
  ? "script-src 'self' 'unsafe-inline' 'unsafe-eval'"
  : "script-src 'self' 'unsafe-inline'";

const SECURITY_HEADERS = [
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      SCRIPT_SRC,
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data:",
      "font-src 'self'",
      "connect-src 'self'",
      "media-src 'self'",
      "worker-src 'self'",
      "manifest-src 'self'",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-src 'none'",
      "frame-ancestors 'none'",
    ].join("; "),
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), magnetometer=(), gyroscope=(), accelerometer=(), interest-cohort=()",
  },
];

const nextConfig: NextConfig = {
  /* config options here */
  poweredByHeader: false,
  experimental: {
    agentUpgrade: "security",
  },
  async headers() {
    return [{ source: "/:path*", headers: SECURITY_HEADERS }];
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
