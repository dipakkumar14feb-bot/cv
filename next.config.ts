import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Vercel-optimized config */
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
