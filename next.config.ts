import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Node.js server by default; local preview uses a separate build directory.
  ...(process.env.SALTSNAP_SERVER_PREVIEW === "1" ? { distDir: ".next-preview" } : {}),
  trailingSlash: true,
  poweredByHeader: false,
  async headers() {
    return [{ source: '/:path*', headers: [
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
      { key: 'Content-Security-Policy', value: "base-uri 'self'; object-src 'none'; frame-ancestors 'self'; form-action 'self'" },
    ] }];
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;