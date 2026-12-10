import type { MetadataRoute } from "next";
import { colleges } from "@/data/colleges";
import { site } from "@/data/site";
import { hasProgrammePages, programmes } from "@/data/programmes";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/contact", "/privacy-policy", "/terms"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.7 })),
    ...colleges.map((c) => ({ url: `${site.url}/universities/${c.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    // Programme pages exist only for universities in PROGRAMME_PAGE_UNIVERSITIES (CU Online)
    ...colleges.filter((u) => hasProgrammePages(u.slug)).flatMap((u) =>
      programmes
        .filter((p) => p.courseIds.some((id) => u.courses.some((c) => c.id === id)))
        .map((p) => ({ url: `${site.url}/universities/${u.slug}/programmes/${p.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    ),
  ];
}
