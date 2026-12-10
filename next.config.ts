import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Optional separate build folder (e.g. NEXT_DIST_DIR=.next-verify) so a test
  // build never clashes with a running "npm run dev", which uses .next
  distDir: process.env.NEXT_DIST_DIR || ".next",
  // Old /colleges URLs moved to /universities
  async redirects() {
    return [
      // Sample (placeholder) universities were removed
      { source: "/universities/northbridge-institute-of-technology", destination: "/#universities", permanent: false },
      { source: "/universities/riverstone-school-of-management", destination: "/#universities", permanent: false },
      { source: "/universities/lakeview-institute-of-health-sciences", destination: "/#universities", permanent: false },
      { source: "/universities/greenvale-university-of-arts-and-science", destination: "/#universities", permanent: false },
      { source: "/universities/highpoint-engineering-university", destination: "/#universities", permanent: false },
      { source: "/universities/heritage-valley-university-of-education", destination: "/#universities", permanent: false },
      { source: "/universities/pinecrest-institute-of-pharmacy", destination: "/#universities", permanent: false },
      { source: "/universities/westbrook-university-of-science-and-humanities", destination: "/#universities", permanent: false },
      // old /colleges/<sample> URLs and renamed sample slugs
      { source: "/colleges/:slug((?:northbridge|riverstone|lakeview|greenvale|highpoint|heritage-valley|pinecrest|westbrook)-.*)", destination: "/#universities", permanent: false },
      { source: "/universities/:slug((?:greenvale|highpoint|heritage-valley|westbrook)-college.*)", destination: "/#universities", permanent: false },
      // General programme pages were removed — CU Online keeps programme pages
      { source: "/programmes", destination: "/#programmes", permanent: false },
      { source: "/programmes/:slug(mba|bba|bca|mca|ba-jmc|ma-jmc|msc-data-science|ma-english|ma-economics|msc-maths)", destination: "/universities/cu-online/programmes/:slug", permanent: false },
      { source: "/programmes/:slug", destination: "/#programmes", permanent: false },
      // DBU, LPU and GKU have no programme pages — send to their course list
      { source: "/universities/:uni(dbu-online|lpu-online|guru-kashi-university)/programmes/:slug", destination: "/universities/:uni#courses", permanent: false },
      // The "all universities" list page was removed — send visitors to the home page section
      { source: "/universities", destination: "/#universities", permanent: false },
      { source: "/colleges", destination: "/#universities", permanent: false },
      { source: "/colleges/:slug", destination: "/universities/:slug", permanent: true },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85],
    // Placeholder photography is served from Unsplash. Add your own image host
    // here (or move images into /public) when you replace the sample content.
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "images.pexels.com" },
    ],
  },
};

export default nextConfig;
