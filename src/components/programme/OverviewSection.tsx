import { CheckCircle2, ClipboardCheck } from "lucide-react";
import DigiLockerCard from "@/components/DigiLockerCard";
import { SectionHeading } from "@/components/ui";
import type { College } from "@/data/colleges";
import { Rings } from "./shared";

type Props = { uni: College; heading: string; text: string[]; points: string[]; eligibility: string; figures: { value: string; label: string }[] };

/** What the course is, the digital degree, who can join and the course in numbers. */
export default function OverviewSection({ uni, heading, text, points, eligibility, figures }: Props) {
  const [lead, ...rest] = text;
  return (
    <section id="overview" className="section scroll-mt-14 bg-white">
      <div className="container-x">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div data-reveal="left">
            <SectionHeading align="left" eyebrow="Programme overview" title={heading} />
            <p className="mt-6 rounded-r-2xl border-l-4 border-gold bg-gold-50 px-5 py-4 text-lg leading-relaxed text-ink">{lead}</p>
            {rest.length > 0 && <div className="mt-5 space-y-4 leading-relaxed text-muted">{rest.map((t) => <p key={t}>{t}</p>)}</div>}
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {points.map((t) => (
                <li key={t} className="flex items-center gap-3 rounded-xl border border-line bg-white px-3.5 py-3 text-sm font-semibold leading-snug text-navy shadow-sm transition-colors hover:border-gold">
                  <CheckCircle2 className="size-5 shrink-0 text-gold-600" aria-hidden /> {t}
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal="right"><DigiLockerCard uni={uni} /></div>
        </div>

        <div data-reveal className="relative isolate mt-10 grid overflow-hidden rounded-3xl bg-linear-to-br from-navy-900 via-navy to-royal/80 text-white shadow-[var(--shadow-lift)] lg:grid-cols-[1fr_1.35fr]">
          <Rings className="-bottom-40 -right-32 size-96" />
          <div className="relative isolate overflow-hidden bg-linear-to-br from-gold to-[#ffd877] p-6 text-navy sm:p-8">
            <ClipboardCheck className="absolute -bottom-8 -right-6 -z-10 size-40 text-navy/[0.07]" aria-hidden />
            <h3 className="flex items-center gap-3.5 font-display text-2xl font-bold leading-tight text-navy">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-navy text-gold shadow-md"><ClipboardCheck className="size-6" aria-hidden /></span> Minimum eligibility
            </h3>
            <p className="mt-4 font-semibold leading-relaxed text-navy">{eligibility}</p>
          </div>
          <dl className={`grid grid-cols-2 content-center gap-y-6 px-2 py-7 sm:px-4 ${figures.length === 3 ? "max-sm:[&>:last-child]:col-span-2 sm:grid-cols-3" : "sm:grid-cols-4"}`}>
            {figures.map((f, i) => (
              <div key={f.label} className={`flex flex-col px-3 text-center sm:px-4 ${i ? "sm:border-l sm:border-white/20" : ""}`}>
                <dt className="order-2 mt-2 text-sm leading-snug text-slate-300">{f.label}</dt>
                <dd className="text-4xl font-extrabold lining-nums leading-none text-gold sm:text-[2.6rem]">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
