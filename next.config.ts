import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Optional separate build folder (e.g. NEXT_DIST_DIR=.next-verify) so a test
  // build never clashes with a running "npm run dev", which uses .next
  distDir: process.env.NEXT_DIST_DIR || ".next",
  // Old /colleges URLs moved to /universities
  async redirects() {
    return [
      { source: "/colleges/greenvale-college-of-arts-and-science", destination: "/universities/greenvale-university-of-arts-and-science", permanent: true },
      { source: "/universities/greenvale-college-of-arts-and-science", destination: "/universities/greenvale-university-of-arts-and-science", permanent: true },
      { source: "/colleges/highpoint-engineering-college", destination: "/universities/highpoint-engineering-university", permanent: true },
      { source: "/universities/highpoint-engineering-college", destination: "/universities/highpoint-engineering-university", permanent: true },
      { source: "/colleges/heritage-valley-college-of-education", destination: "/universities/heritage-valley-university-of-education", permanent: true },
      { source: "/universities/heritage-valley-college-of-education", destination: "/universities/heritage-valley-university-of-education", permanent: true },
      { source: "/colleges/westbrook-college-of-science-and-humanities", destination: "/universities/westbrook-university-of-science-and-humanities", permanent: true },
      { source: "/universities/westbrook-college-of-science-and-humanities", destination: "/universities/westbrook-university-of-science-and-humanities", permanent: true },
      { source: "/colleges", destination: "/universities", permanent: true },
      { source: "/colleges/:slug", destination: "/universities/:slug", permanent: true },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    // Placeholder photography is served from Unsplash. Add your own image host
    // here (or move images into /public) when you replace the sample content.
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
};

export default nextConfig;
