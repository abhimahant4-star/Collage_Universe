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
    // Photos do not go through Vercel's image resizer (see src/lib/imageLoader.ts).
    loader: "custom",
    loaderFile: "./src/lib/imageLoader.ts",
    // Keep in step with WIDTHS in scripts/image-sizes.mjs
    deviceSizes: [640, 828, 1200, 1920],
    imageSizes: [96, 256, 384],
  },
  // Let browsers and Vercel's network keep photos and logos for a week
  async headers() {
    return ["img", "logos", "campus", "reviews", "certificates", "docs"].map((dir) => ({
      source: `/${dir}/:path*`,
      headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=2592000" }],
    }));
  },
};

export default nextConfig;
