import { ArrowRight, BadgeCheck, BookOpen, Briefcase, CalendarCheck, CheckCircle2, Code2, FileCheck2, GraduationCap, Layers, Lightbulb, Mic, MonitorPlay, Phone, Presentation, UserCheck, type LucideIcon } from "lucide-react";
import { site } from "@/data/site";
import { BarTitle, delay, Rings } from "./shared";

/** Icon for a highlight, picked from its title. */
function iconFor(title: string): LucideIcon {
  const t = title.toLowerCase();
  if (/exam/.test(t)) return CalendarCheck;
  if (/digilocker/.test(t)) return FileCheck2;
  if (/ugc|entitled/.test(t)) return BadgeCheck;
  if (/live|recorded|class/.test(t)) return MonitorPlay;
  if (/code|capstone/.test(t)) return Code2;
  if (/media/.test(t)) return Mic;
  if (/case|project|presentation/.test(t)) return Presentation;
  if (/portfolio/.test(t)) return Briefcase;
  if (/speciali|elective|choose/.test(t)) return Layers;
  if (/research|teaching/.test(t)) return GraduationCap;
  return BookOpen;
}

/** Reasons to pick the course beside a navy lead card, then skills and who it suits. */
export default function HighlightsSection({ title, highlights, skills, who }: { title: string; highlights: { title: string; text: string }[]; skills: string[]; who: string[] }) {
  const lists = [
    { Icon: Lightbulb, title: "Skills you will build", items: skills },
    { Icon: UserCheck, title: "Who should apply", items: who },
  ];
  return (
    <section id="highlights" className="section scroll-mt-14 bg-tint">
      <div className="container-x">
        <div className="grid gap-5 lg:grid-cols-[0.8fr_1.6fr] lg:gap-6">
          <div data-reveal="left" className="relative isolate flex flex-col justify-center overflow-hidden rounded-3xl bg-linear-to-br from-navy-900 via-navy to-royal/80 p-7 text-white shadow-[var(--shadow-lift)] sm:p-9">
            <Rings className="-bottom-32 -right-32 size-96" />
            <p className="eyebrow text-gold"><span className="h-px w-6 bg-gold" aria-hidden /> Programme highlights</p>
            <h2 className="mt-3 text-balance font-display text-3xl font-bold leading-tight text-white sm:text-4xl lg:max-xl:text-[1.8rem]">Why choose the <span className="text-gold">{title}?</span></h2>
            <p className="mt-4 text-slate-200">Not sure this course is right for you? Tell us your marks and career goal, and our counsellor will guide you for free.</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
              <a href="#enquiry" className="btn-gold px-5">Get free advice <ArrowRight className="size-4" aria-hidden /></a>
              <a href={site.contact.phoneHref} className="inline-flex min-h-11 items-center gap-2 font-semibold text-white hover:text-gold"><Phone className="size-4 text-gold" aria-hidden /> {site.contact.phone}</a>
            </div>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {highlights.map((h, i) => {
              const Icon = iconFor(h.title);
              return (
                <li key={h.title} data-reveal style={delay(i % 2)} className="card-hover group relative isolate flex gap-4 overflow-hidden rounded-2xl border border-line bg-white p-5 shadow-[var(--shadow-card)]">
                  <span className="absolute inset-y-0 left-0 w-1 bg-linear-to-b from-gold to-royal" aria-hidden />
                  <span className="absolute -bottom-2 right-3 -z-10 font-display text-6xl font-bold lining-nums leading-none text-navy/[0.06] transition-colors group-hover:text-gold/40" aria-hidden>0{i + 1}</span>
                  <span className={`grid size-12 shrink-0 place-items-center rounded-xl shadow-md ${i % 4 === 0 || i % 4 === 3 ? "bg-navy text-gold" : "bg-gold text-navy"}`}><Icon className="size-6" aria-hidden /></span>
                  <div className="min-w-0">
                    <h3 className="text-lg font-bold leading-snug text-navy">{h.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{h.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-2">
          {lists.map((l, i) => (
            <div key={l.title} data-reveal={i ? "right" : "left"} className="overflow-hidden rounded-2xl border border-line bg-white shadow-[var(--shadow-card)]">
              <BarTitle Icon={l.Icon}>{l.title}</BarTitle>
              <ul className="grid gap-x-6 gap-y-3 p-5 sm:grid-cols-2">
                {l.items.map((x) => (
                  <li key={x} className="flex items-start gap-2.5 text-sm font-medium leading-snug text-ink"><CheckCircle2 className="size-[1.15rem] shrink-0 text-gold-600" aria-hidden /> {x}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
