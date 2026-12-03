import type { MetadataRoute } from "next";
import { colleges } from "@/data/colleges";
import { site } from "@/data/site";
import { programmes } from "@/data/programmes";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/programmes", "/contact", "/privacy-policy", "/terms"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.7 })),
    ...colleges.map((c) => ({ url: `${site.url}/universities/${c.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...programmes.map((p) => ({ url: `${site.url}/programmes/${p.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
