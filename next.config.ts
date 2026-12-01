import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Optional separate build folder (e.g. NEXT_DIST_DIR=.next-verify) so a test
  // build never clashes with a running "npm run dev", which uses .next
  distDir: process.env.NEXT_DIST_DIR || ".next",
  images: {
    formats: ["image/avif", "image/webp"],
    // Placeholder photography is served from Unsplash. Add your own image host
    // here (or move images into /public) when you replace the sample content.
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
};

export default nextConfig;
