import type { NextConfig } from "next";

// Only the Next.js development tools need eval. Static hosting gets
// a per-page script hash policy when the export is packaged.
const IS_EXPORT = process.env.HOSTINGER_EXPORT === "1";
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
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), magnetometer=(), gyroscope=(), accelerometer=()",
  },
];

const nextConfig: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  experimental: {
    agentUpgrade: "security",
    // Avoid reusing failed worker socket connections across isolated Windows builds.
    turbopackFileSystemCacheForBuild: false,
  },
  ...(IS_EXPORT ? {
    output: "export" as const,
    trailingSlash: true,
    images: {
      loader: "custom" as const,
      loaderFile: "./lib/static-image.ts",
      imageSizes: [48, 96, 240, 320],
      deviceSizes: [360, 480, 640, 828, 1024, 1200],
    },
  } : {
    async headers() {
      return [{ source: "/:path*", headers: SECURITY_HEADERS }];
    },
  }),
  turbopack: {
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
