import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep Turbopack scoped to the website when the library and website
  // lockfiles are both present in the project.
  turbopack: {
    root: __dirname,
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "img.shields.io" },
      { protocol: "https", hostname: "raw.githubusercontent.com" },
    ],
  },
};

export default nextConfig;
