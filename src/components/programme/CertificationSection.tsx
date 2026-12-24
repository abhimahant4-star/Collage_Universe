import { Award } from "lucide-react";
import { SectionHeading } from "@/components/ui";
import type { Certification } from "@/data/programmes";
import { delay, Rings, wrapCard } from "./shared";

/** The industry certificates that are part of this course. */
export default function CertificationSection({ heading, text, items }: Omit<Certification, "base">) {
  return (
    <section id="certification" className="section relative isolate scroll-mt-14 overflow-hidden bg-linear-to-br from-navy-900 via-navy to-[#234a86]">
      <Rings className="-left-52 -top-52 size-[38rem]" />
      <div className="container-x">
        <div data-reveal><SectionHeading light eyebrow="Industry certification" title={heading} text={text} /></div>
        <ul className="mt-10 flex flex-wrap justify-center gap-4 sm:gap-5">
          {items.map((c, i) => (
            <li key={c.title} data-reveal style={delay(i % 3)} className={`flex w-full gap-4 rounded-2xl border-t-[3px] border-gold bg-white p-5 shadow-xl sm:p-6 ${wrapCard(items.length)}`}>
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-navy text-gold"><Award className="size-6" aria-hidden /></span>
              <div className="min-w-0">
                <h3 className="text-lg font-bold leading-snug text-navy">{c.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{c.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
