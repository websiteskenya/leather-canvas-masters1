import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A stray package-lock.json higher up in the user folder can make Next guess the wrong root.
  outputFileTracingRoot: process.cwd(),
  images: { formats: ["image/avif", "image/webp"] },
};

export default nextConfig;
