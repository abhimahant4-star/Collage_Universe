import { BookOpen, Check, HeartHandshake, MonitorPlay, Sparkles, Star, TrendingUp, Trophy, UserCheck, type LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/ui";
import { delay, wrapCard, wrapRow } from "./shared";

function iconFor(heading: string): LucideIcon {
  const t = heading.toLowerCase();
  if (/highlight/.test(t)) return Star;
  if (/why/.test(t)) return Trophy;
  if (/teach/.test(t)) return MonitorPlay;
  if (/benefit/.test(t)) return Sparkles;
  if (/assist/.test(t)) return HeartHandshake;
  if (/outcome/.test(t)) return TrendingUp;
  if (/candidate/.test(t)) return UserCheck;
  return BookOpen;
}

/** Short fact lists about the course. */
export default function KnowMoreSection({ title, groups, tint }: { title: string; groups: { heading: string; labels: string[] }[]; tint?: boolean }) {
  return (
    <section id="know-more" className={`section scroll-mt-14 ${tint ? "bg-tint" : "bg-white"}`}>
      <div className="container-x">
        <div data-reveal><SectionHeading eyebrow="Know more" title={`More about the ${title}`} text="How you learn, what you gain and the help you get." /></div>
        <ul className={wrapRow}>
          {groups.map((g, i) => {
            const Icon = iconFor(g.heading);
            return (
              <li key={g.heading} data-reveal style={delay(i % 3)} className={`card-hover group relative isolate overflow-hidden rounded-2xl border border-line bg-white p-5 shadow-[var(--shadow-card)] sm:p-6 ${wrapCard(groups.length)}`}>
                <span className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-gold via-gold to-royal" aria-hidden />
                <Icon className="absolute -right-5 -top-4 -z-10 size-28 text-navy/[0.05] transition-colors group-hover:text-gold/25" aria-hidden />
                <div className="flex items-center gap-3.5">
                  <span className={`grid size-12 shrink-0 place-items-center rounded-xl shadow-md ${i % 2 ? "bg-gold text-navy" : "bg-navy text-gold"}`}><Icon className="size-6" aria-hidden /></span>
                  <h3 className="text-lg font-bold leading-snug text-navy">{g.heading}</h3>
                </div>
                <ul className="mt-4 grid gap-2.5 border-t border-dashed border-line pt-4">
                  {g.labels.map((l) => (
                    <li key={l} className="flex items-start gap-2.5 text-[15px] font-medium leading-snug text-ink">
                      <span className="mt-px grid size-5 shrink-0 place-items-center rounded-full bg-gold-50 text-gold-600 ring-1 ring-gold/50"><Check className="size-3" strokeWidth={3} aria-hidden /></span> {l}
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
