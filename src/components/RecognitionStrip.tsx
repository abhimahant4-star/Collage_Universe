/* eslint-disable @next/next/no-img-element -- official recognition logos */
import { GraduationCap } from "lucide-react";

const LOGO = "max-h-full w-auto max-w-full object-contain";
const items = [
  { title: "UGC Entitled", text: "Online degrees under UGC regulations", mark: <img loading="lazy" src="/img/logos/ugc-256.webp" alt="University Grants Commission (UGC) logo" className={LOGO} /> },
  { title: "NAAC Accredited", text: "Partner universities up to A++ grade", mark: <img loading="lazy" src="/img/logos/naac-grade-a-plus-384.webp" alt="NAAC Grade A+ accredited university logo" className={LOGO} /> },
  { title: "NIRF Ranked", text: "Partner universities ranked by NIRF", mark: <img loading="lazy" src="/img/logos/nirf-256.webp" alt="National Institutional Ranking Framework (NIRF) logo" className={LOGO} /> },
  { title: "WES Support", text: "Degree evaluation for USA & Canada", mark: <img loading="lazy" src="/logos/wes.svg" alt="World Education Services (WES) logo" className={LOGO} /> },
  {
    title: "UG & PG Degrees",
    text: "Bachelor's, master's & diploma programmes",
    mark: (
      <span className="flex items-center gap-2.5" role="img" aria-label="UG and PG programmes">
        <span className="grid size-12 place-items-center rounded-full bg-navy text-gold ring-2 ring-gold ring-offset-2 sm:size-14"><GraduationCap className="size-7 sm:size-8" aria-hidden /></span>
        <span className="font-display text-xl font-black leading-none text-navy sm:text-2xl">UG<br />&amp; PG</span>
      </span>
    ),
  },
];

/** Recognition band: one white panel with the official logos side by side. */
export default function RecognitionStrip() {
  return (
    <section aria-labelledby="recognised-h" className="relative bg-[#f3f6fd] pb-4 pt-12 sm:pt-14">
      <div className="container-x">
        <h2 id="recognised-h" data-reveal className="text-center font-display text-2xl font-bold text-navy sm:text-4xl">
          Recognised, accredited &amp; <span className="text-royal">trusted</span>
        </h2>
        <div data-reveal className="mt-8 overflow-hidden rounded-3xl border border-line bg-white shadow-[0_24px_50px_-24px_rgb(20_43_74/0.35)]">
          <div className="h-1.5 bg-linear-to-r from-navy via-royal to-gold" aria-hidden />
          {/* 1px gaps over the line colour draw the dividers */}
          <ul className="grid grid-cols-2 gap-px bg-line lg:grid-cols-5">
            {items.map((it) => (
              <li key={it.title} className="group relative flex flex-col items-center bg-white px-3 py-6 text-center transition-colors duration-300 last:col-span-2 hover:bg-gold-50 sm:px-5 sm:py-8 lg:last:col-span-1">
                <span className="grid h-16 w-full max-w-40 place-items-center transition-transform duration-300 group-hover:scale-108 sm:h-20 [&>*]:min-h-0">{it.mark}</span>
                <span className="mt-5 h-1 w-8 rounded-full bg-gold transition-all duration-300 group-hover:w-16" aria-hidden />
                <h3 className="mt-3 text-base font-bold text-navy sm:text-lg">{it.title}</h3>
                <p className="mt-1 max-w-52 text-xs text-muted sm:text-sm">{it.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
