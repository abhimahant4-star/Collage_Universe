import Link from "next/link";
import { ArrowUpRight, BookOpen, GraduationCap, ListChecks, type LucideIcon } from "lucide-react";
import type { CourseCard } from "./CourseCarousel";

const LEVELS = [{ key: "Postgraduate" }, { key: "Undergraduate" }, { key: "Diploma" }] as const;

const LEVEL_ICON: Record<CourseCard["level"], LucideIcon> = { Postgraduate: GraduationCap, Undergraduate: BookOpen, Diploma: ListChecks };

/** Every course on one screen, grouped by level, so nobody has to swipe through cards one by one. */
export default function AllProgrammes({ courses }: { courses: CourseCard[] }) {
  const groups = LEVELS.map((l) => ({ ...l, list: courses.filter((c) => c.level === l.key) })).filter((g) => g.list.length);
  const big = groups.reduce((m, g) => (g.list.length > m.list.length ? g : m), groups[0]);
  // A long diploma list gets its own full-width row; beside the big list it would leave a large gap
  const below = groups.filter((g) => g !== big && g.key === "Diploma" && g.list.length > 4);
  const rest = groups.filter((g) => g !== big && !below.includes(g));
  const wide = rest.length ? "" : "lg:grid-cols-3";
  const panel = (g: (typeof groups)[number], cols: string) => {
    const Icon = LEVEL_ICON[g.key];
    return (
      <div key={g.key} className="relative isolate min-w-0 overflow-hidden rounded-3xl border border-white/10 bg-linear-to-br from-navy-900 via-navy to-navy-700 p-5 shadow-[var(--shadow-lift)] sm:p-6">
        <h3 className="flex items-center gap-3 text-lg font-bold text-white sm:text-xl">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gold text-navy"><Icon className="size-5" aria-hidden /></span>
          {g.key} programmes
          <span className="ml-auto rounded-full bg-white/10 px-2.5 py-0.5 text-sm font-bold lining-nums text-gold ring-1 ring-white/15">{g.list.length}</span>
        </h3>
        <ul className={`mt-5 grid grid-cols-1 gap-2.5 ${cols}`}>
          {g.list.map((c) => (
            <li key={c.id} className="min-w-0">
              <Link href={c.href} className="group flex min-h-14 items-center gap-3 rounded-xl border border-white/15 bg-white/[0.05] px-4 py-2.5 transition-colors hover:border-gold hover:bg-gold/10">
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold leading-snug text-white transition-colors group-hover:text-gold">{c.title}</span>
                  <span className="block truncate text-xs text-slate-300">{c.duration.replace(/\s*\(.*/, "")}{c.credits ? ` · ${c.credits.replace(/^(\d+)/, "$1 credits")}` : ""}</span>
                </span>
                <ArrowUpRight className="size-4 shrink-0 text-gold transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    );
  };
  return (
    <section aria-labelledby="all-programmes" className="bg-white pb-16 sm:pb-20"><div className="container-x">
      <h2 id="all-programmes" className="flex items-center justify-center gap-3 text-center font-display text-2xl font-bold text-navy sm:text-3xl">
        <span className="h-px w-8 bg-gold" aria-hidden /> All programmes at a glance <span className="h-px w-8 bg-gold" aria-hidden />
      </h2>
      <p className="mt-2 text-center text-muted">{courses.length} programmes. Tap a name to see its details.</p>
      <div className={`mt-7 grid grid-cols-1 items-start gap-5 ${rest.length ? "lg:grid-cols-3" : ""}`}>
        <div className={`min-w-0 ${rest.length ? "lg:col-span-2" : ""}`}>{panel(big, `sm:grid-cols-2 ${wide}`)}</div>
        {rest.length > 0 && <div className={`grid min-w-0 gap-5 ${rest.length > 1 ? "max-lg:sm:grid-cols-2" : ""}`}>{rest.map((g) => panel(g, rest.length === 1 ? "max-lg:sm:grid-cols-2" : ""))}</div>}
        {below.map((g) => <div key={g.key} className="min-w-0 lg:col-span-full">{panel(g, "sm:grid-cols-2 lg:grid-cols-3")}</div>)}
      </div>
    </div></section>
  );
}
