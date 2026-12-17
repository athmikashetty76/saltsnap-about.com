import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Node.js server by default; local preview uses a separate build directory.
  ...(process.env.SALTSNAP_SERVER_PREVIEW === "1" ? { distDir: ".next-preview" } : {}),
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;