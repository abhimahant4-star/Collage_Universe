import { ArrowRight, Award, BadgeCheck, BookOpen, BriefcaseBusiness, CalendarCheck, IndianRupee, Phone, Presentation, type LucideIcon } from "lucide-react";
import { site } from "@/data/site";

export type Reason = { Icon: LucideIcon; title: string; text: string };

/** Icon for a reason written by the client, picked from its title. */
export function reasonIcon(title: string): LucideIcon {
  const t = title.toLowerCase();
  if (/exam/.test(t)) return CalendarCheck;
  if (/fee|pocket/.test(t)) return IndianRupee;
  if (/placement/.test(t)) return BriefcaseBusiness;
  if (/industry/.test(t)) return Presentation;
  if (/humanities|teaching/.test(t)) return BookOpen;
  if (/success/.test(t)) return Award;
  return BadgeCheck;
}

/** Reasons to choose the university: a navy lead card next to numbered cards, in the site's own colours. */
export default function WhySection({ name, reasons }: { name: string; reasons: Reason[] }) {
  return (
    <section id="highlights" className="section scroll-mt-14 bg-tint">
      <div className="container-x grid gap-5 lg:grid-cols-[0.85fr_1.5fr] lg:gap-6">
        <div data-reveal="left" className="relative isolate flex flex-col justify-center overflow-hidden rounded-3xl bg-linear-to-br from-navy-900 via-navy to-royal/80 p-7 text-white shadow-[var(--shadow-lift)] sm:p-9">
          <svg viewBox="0 0 400 400" className="absolute -bottom-32 -right-32 -z-10 size-96 text-white/[0.07]" fill="none" stroke="currentColor" strokeWidth="26" aria-hidden>
            <circle cx="200" cy="200" r="60" /><circle cx="200" cy="200" r="120" /><circle cx="200" cy="200" r="180" />
          </svg>
          <p className="eyebrow text-gold"><span className="h-px w-6 bg-gold" aria-hidden /> University highlights</p>
          <h2 className="mt-3 text-balance font-display text-3xl font-bold leading-tight text-white sm:text-[2.6rem]">
            Why consider <span className="text-gold">{name}?</span>
          </h2>
          <p className="mt-4 text-slate-200">Not sure if it fits you? Tell us your marks, budget and career goal, and our counsellor will guide you for free.</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
            <a href="#enquiry" className="btn-gold px-5">Get free advice <ArrowRight className="size-4" aria-hidden /></a>
            <a href={site.contact.phoneHref} className="inline-flex min-h-11 items-center gap-2 font-semibold text-white hover:text-gold"><Phone className="size-4 text-gold" aria-hidden /> {site.contact.phone}</a>
          </div>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5">
          {reasons.map(({ Icon, title, text }, i) => (
            <li key={title} data-reveal style={{ "--reveal-delay": `${i * 90}ms` } as React.CSSProperties} className="card-hover group relative isolate overflow-hidden rounded-2xl border border-line bg-white p-5 shadow-[var(--shadow-card)] max-sm:flex max-sm:gap-4 sm:p-6">
              <span className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-gold via-gold to-royal" aria-hidden />
              <span className="absolute right-4 top-3 -z-10 font-display text-6xl font-bold lining-nums leading-none text-navy/[0.07] transition-colors group-hover:text-gold/40 max-sm:hidden" aria-hidden>0{i + 1}</span>
              <span className={`grid size-12 shrink-0 place-items-center rounded-xl shadow-md sm:size-14 ${i % 3 === 0 ? "bg-navy text-gold" : "bg-gold text-navy"}`}><Icon className="size-6" aria-hidden /></span>
              <div className="min-w-0 sm:mt-5">
                <h3 className="text-lg font-bold leading-snug text-navy">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
