"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";

const UNIVERSITY_SECTIONS: [string, string][] = [["about", "About"], ["highlights", "Highlights"], ["courses", "Courses"], ["fees", "Fees"], ["your-degree", "Degree"], ["placements", "Placements"], ["campus", "Campus"], ["admission", "Admission"], ["apply", "Apply"], ["faq", "FAQ"]];

/** Sticky in-page menu that marks the section being read, in navy and gold. */
export default function SectionNav({ name, sections = UNIVERSITY_SECTIONS }: { name: string; sections?: [string, string][] }) {
  const [active, setActive] = useState<string>("");
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-35% 0px -60% 0px" },
    );
    sections.forEach(([id]) => { const el = document.getElementById(id); if (el) seen.observe(el); });
    return () => seen.disconnect();
  }, [sections]);

  // Keep the marked link visible on phones, without moving the page itself
  useEffect(() => {
    const ul = list.current;
    const a = ul?.querySelector<HTMLElement>("[aria-current]");
    if (ul && a) ul.scrollTo({ left: a.offsetLeft - ul.clientWidth / 2 + a.offsetWidth / 2, behavior: "smooth" });
  }, [active]);

  return (
    <nav aria-label="On this page" className="sticky top-[6.5rem] z-30 border-b border-line bg-white/95 shadow-sm backdrop-blur">
      <div className="container-x flex items-center gap-4">
        <span className="hidden max-w-44 shrink-0 truncate border-r border-line pr-4 font-display text-lg font-bold text-navy lg:block">{name}</span>
        <ul ref={list} className="relative flex min-w-0 flex-1 overflow-x-auto text-sm font-medium [scrollbar-width:none]">
          {sections.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} aria-current={active === id ? "true" : undefined} className={`block whitespace-nowrap border-b-[3px] px-3 pb-3 pt-3.5 transition-colors lg:max-xl:px-2 ${active === id ? "border-gold font-bold text-navy" : "border-transparent text-muted hover:text-navy"}`}>{label}</a>
            </li>
          ))}
        </ul>
        <a href="#enquiry" className="hidden shrink-0 items-center gap-1.5 rounded-full bg-navy px-4 py-2 text-sm font-bold text-white transition-transform hover:-translate-y-0.5 lg:inline-flex">Apply <ArrowRight className="size-4" aria-hidden /></a>
      </div>
    </nav>
  );
}
