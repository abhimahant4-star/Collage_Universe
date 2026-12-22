import Image from "next/image";
import { ArrowRight, Award, CheckCircle2 } from "lucide-react";
import { SectionHeading } from "@/components/ui";
import type { FeeSet } from "@/data/courses";
import { inr } from "@/lib/format";
import { Rings } from "./shared";

export type Option = { id: string; label: string; badge: string; summary: string; extras: string[]; photo: string; fees?: FeeSet & { ebd?: FeeSet } };

/** The regular course next to the version with extra certificates. */
export default function OptionsSection({ name, options }: { name: string; options: Option[] }) {
  return (
    <section id="options" className="section relative isolate scroll-mt-14 overflow-hidden bg-linear-to-br from-navy-900 via-navy to-[#234a86]">
      <Rings className="-left-52 -top-52 size-[38rem]" />
      <div className="container-x">
        <div data-reveal><SectionHeading light eyebrow="Two ways to study" title={`Choose your ${name}`} text="Both options lead to the same UGC-entitled degree. Pick the one that fits your goals and budget." /></div>
        <div className="relative mt-10 grid gap-6 lg:grid-cols-2">
          <span className="absolute left-1/2 top-24 z-10 hidden size-14 -translate-x-1/2 place-items-center rounded-full border-4 border-navy bg-gold font-extrabold text-navy shadow-lg lg:grid" aria-hidden>OR</span>
          {options.map((o, i) => {
            const plus = i > 0;
            const now = o.fees?.ebd?.semester ?? o.fees?.semester;
            return (
              <article key={o.id} data-reveal={plus ? "right" : "left"} className={`group flex flex-col overflow-hidden rounded-3xl border-2 bg-white shadow-xl ${plus ? "border-gold" : "border-white/20"}`}>
                <div className="relative h-52 overflow-hidden bg-navy">
                  <Image src={o.photo} alt="" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-linear-to-t from-navy-900/95 via-navy-900/30 to-transparent" aria-hidden />
                  <span className={`absolute left-5 top-5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider text-navy shadow ${plus ? "bg-gold" : "bg-white"}`}>{o.badge}</span>
                  <h3 className="absolute inset-x-6 bottom-4 font-display text-2xl font-bold leading-tight text-white sm:text-3xl">{o.label}</h3>
                </div>
                <div className="flex flex-1 flex-col border-t-[3px] border-gold p-5 sm:p-7">
                  <p className="leading-relaxed text-muted">{o.summary}</p>
                  <ul className="mt-5 grid gap-2.5">
                    {o.extras.map((x) => (
                      <li key={x} className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-navy ${plus ? "bg-gold-50" : "bg-surface"}`}>
                        {plus ? <Award className="size-5 shrink-0 text-gold-600" aria-hidden /> : <CheckCircle2 className="size-5 shrink-0 text-gold-600" aria-hidden />} {x}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-6">
                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-dashed border-line pt-5">
                      <div>
                        <p className="text-xs font-semibold text-muted">{o.fees?.ebd ? "With early bird discount" : "Fees"}</p>
                        <p className="mt-0.5 text-2xl font-extrabold lining-nums leading-tight text-navy">{now ? <>{inr(now)}<span className="text-sm font-medium text-muted"> / semester</span></> : "On request"}</p>
                        {o.fees?.ebd?.semester && o.fees.semester && <p className="text-xs text-muted">Regular fee {inr(o.fees.semester)}</p>}
                      </div>
                      <a href="#enquiry" className={`${plus ? "btn-gold" : "btn-primary"} max-sm:w-full`}>Apply for this option <ArrowRight className="size-4" aria-hidden /></a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
