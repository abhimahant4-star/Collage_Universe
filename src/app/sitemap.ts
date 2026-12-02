import type { MetadataRoute } from "next";
import { colleges } from "@/data/colleges";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/universities", "/contact", "/privacy-policy", "/terms"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.7 })),
    ...colleges.map((c) => ({ url: `${site.url}/universities/${c.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
