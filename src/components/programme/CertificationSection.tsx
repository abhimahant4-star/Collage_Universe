import { Award } from "lucide-react";
import { SectionHeading } from "@/components/ui";
import type { Certification } from "@/data/programmes";
import { delay, Rings, wrapCard } from "./shared";

/** The industry certificates that are part of this course. */
export default function CertificationSection({ heading, text, items }: Omit<Certification, "base">) {
  const withLogos = items.every((c) => c.logo);
  return (
    <section id="certification" className="section relative isolate scroll-mt-14 overflow-hidden bg-linear-to-br from-navy-900 via-navy to-[#234a86]">
      <Rings className="-left-52 -top-52 size-[38rem]" />
      <div className="container-x">
        {withLogos ? (
          <div data-reveal className="mx-auto max-w-3xl text-center">
            <p className="eyebrow text-gold"><span className="h-px w-6 bg-gold" aria-hidden />Included with your degree</p>
            <h2 className="mt-3 font-display text-4xl font-bold leading-tight text-gold sm:text-5xl">{heading}</h2>
            <p className="mt-4 text-lg text-slate-300">{text}</p>
          </div>
        ) : (
          <div data-reveal><SectionHeading light eyebrow="Industry certification" title={heading} text={text} /></div>
        )}
        <ul className="mt-10 flex flex-wrap justify-center gap-4 sm:gap-5">
          {items.map((c, i) => c.logo ? (
            <li key={c.title} data-reveal style={delay(i % 3)} className="flex w-full flex-col overflow-hidden rounded-3xl bg-white shadow-xl ring-2 ring-gold/70 md:w-[calc(33.333%-0.834rem)]">
              <div className="grid h-36 place-items-center px-5 lg:h-44">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.logo.src} alt={c.logo.alt} width={c.logo.width} height={c.logo.height} loading="lazy" className="h-auto max-h-20 w-auto max-w-full object-contain lg:max-h-24" />
              </div>
              <div className="flex-1 border-t-[3px] border-gold bg-tint p-5 sm:p-6">
                <h3 className="text-lg font-bold leading-snug text-navy">{c.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{c.text}</p>
              </div>
            </li>
          ) : (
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
