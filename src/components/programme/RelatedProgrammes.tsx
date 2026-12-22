import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, GraduationCap } from "lucide-react";
import { SectionHeading } from "@/components/ui";
import { inr } from "@/lib/format";
import { delay } from "./shared";

export type RelatedProgramme = { href: string; title: string; tagline: string; photo: string; duration: string; level: string; fee?: number };

/** Other courses of the same university, with what a student compares first. */
export default function RelatedProgrammes({ items, uniName }: { items: RelatedProgramme[]; uniName: string }) {
  return (
    <section className="section bg-tint">
      <div className="container-x">
        <div data-reveal><SectionHeading eyebrow="Explore more" title={`More programmes at ${uniName}`} text="Compare length, level and fees before you decide." /></div>
        <ul className="swipe-row swipe-tablet mt-10 grid gap-6 lg:grid-cols-3">
          {items.map((r, i) => (
            <li key={r.href} data-reveal style={delay(i)}>
              <Link href={r.href} className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1.5 hover:border-gold hover:shadow-[var(--shadow-lift)]">
                <span className="relative block h-48 overflow-hidden bg-navy">
                  <Image src={r.photo} alt="" fill sizes="(min-width: 1024px) 33vw, 80vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <span className="absolute inset-0 bg-linear-to-t from-navy-900/95 via-navy-900/30 to-transparent" aria-hidden />
                  <span className="absolute inset-x-5 bottom-4 font-display text-2xl font-bold leading-tight text-white">{r.title}</span>
                </span>
                <span className="flex flex-1 flex-col border-t-[3px] border-gold p-5">
                  <span className="flex flex-wrap gap-2 text-xs font-bold text-navy">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/50 bg-gold-50 px-3 py-1"><Clock className="size-3.5 text-gold-600" aria-hidden /> {r.duration}</span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/50 bg-gold-50 px-3 py-1"><GraduationCap className="size-3.5 text-gold-600" aria-hidden /> {r.level}</span>
                  </span>
                  <span className="mt-3 block text-sm leading-relaxed text-muted">{r.tagline}</span>
                  <span className="mt-auto block pt-4">
                    <span className="flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-line pt-4">
                      <span className="text-xs text-muted">{r.fee ? <>Fees from<strong className="block text-lg font-extrabold lining-nums leading-tight text-navy">{inr(r.fee)} <span className="text-xs font-medium text-muted">/ sem</span></strong></> : "Fees on request"}</span>
                      <span className="btn-gold shrink-0 px-4 max-[359px]:w-full">View course <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden /></span>
                    </span>
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
