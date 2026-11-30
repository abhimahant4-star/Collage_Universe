import { BookOpen, CalendarCheck, CheckCircle2, FileText, Headphones, LayoutDashboard, PlayCircle, Video } from "lucide-react";
import CrestMark from "./CrestMark";

/**
 * Illustration of the online study experience: a laptop showing a student
 * dashboard and a phone showing the 24×7 support chat. Decorative only.
 */
export default function LearningMockup() {
  return (
    <figure className="relative mx-auto w-full max-w-xl pb-10 lg:pb-16">
      <figcaption className="sr-only">
        Illustration of an online student dashboard with a live class, a submitted assignment, a weekend exam and a 24×7 support chat.
      </figcaption>

      {/* Laptop */}
      <div aria-hidden className="relative">
        <div className="rounded-t-2xl border-[10px] border-b-0 border-navy-900 bg-navy-900 shadow-[var(--shadow-lift)]">
          <div className="flex items-center gap-1.5 rounded-t-md bg-navy px-3 py-2">
            <span className="size-2 rounded-full bg-red-400" />
            <span className="size-2 rounded-full bg-gold" />
            <span className="size-2 rounded-full bg-green-400" />
            <span className="ml-3 truncate rounded bg-white/10 px-2 py-0.5 text-[10px] text-slate-300">portal.collegeuniverse · Student dashboard</span>
          </div>
          <div className="grid grid-cols-[44px_1fr] bg-surface">
            <div className="flex flex-col items-center gap-3 bg-white py-3">
              <CrestMark className="size-6" />
              {[LayoutDashboard, Video, FileText, BookOpen].map((I, i) => (
                <span key={i} className={`grid size-7 place-items-center rounded-md ${i === 0 ? "bg-royal-50 text-royal" : "text-slate-400"}`}>
                  <I className="size-3.5" />
                </span>
              ))}
            </div>
            <div className="p-3 sm:p-4">
              <p className="text-[11px] text-muted">Welcome back</p>
              <p className="font-display text-sm font-bold text-navy sm:text-base">Your MBA · Semester 2</p>

              <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                <div className="rounded-lg bg-navy p-3 text-white">
                  <p className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-gold"><PlayCircle className="size-3" /> Live class</p>
                  <p className="mt-1 text-xs font-semibold">Marketing Management</p>
                  <p className="text-[10px] text-slate-300">Today · 7:30 PM slot</p>
                  <span className="mt-2 inline-block rounded bg-gold px-2 py-0.5 text-[10px] font-semibold text-navy">Join class</span>
                </div>
                <div className="rounded-lg bg-white p-3 ring-1 ring-line">
                  <p className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-muted"><CalendarCheck className="size-3 text-royal" /> Next exam</p>
                  <p className="mt-1 text-xs font-semibold text-navy">Business Statistics</p>
                  <p className="text-[10px] text-muted">Saturday · 10:00 AM</p>
                  <span className="mt-2 inline-block rounded bg-royal-50 px-2 py-0.5 text-[10px] font-semibold text-royal-700">Weekend slot</span>
                </div>
              </div>

              <div className="mt-2.5 rounded-lg bg-white p-3 ring-1 ring-line">
                <div className="flex items-center justify-between text-[10px]">
                  <span className="font-semibold text-navy">Semester progress</span>
                  <span className="text-muted">72%</span>
                </div>
                <div className="mt-1.5 h-1.5 rounded-full bg-surface">
                  <div className="h-1.5 w-[72%] rounded-full bg-linear-to-r from-royal to-gold" />
                </div>
                <ul className="mt-2.5 grid gap-1.5 text-[10px]">
                  <li className="flex items-center gap-1.5 text-ink"><CheckCircle2 className="size-3 text-success" /> Assignment 3 submitted online</li>
                  <li className="flex items-center gap-1.5 text-ink"><CheckCircle2 className="size-3 text-success" /> Case study uploaded</li>
                  <li className="flex items-center gap-1.5 text-muted"><span className="size-3 rounded-full border border-slate-300" /> Project draft · due Friday</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="mx-auto h-3 w-[108%] -translate-x-[3.7%] rounded-b-xl bg-linear-to-b from-slate-300 to-slate-400" />
        <div className="mx-auto h-1.5 w-1/4 rounded-b-lg bg-slate-400" />
      </div>

      {/* Phone */}
      <div aria-hidden className="animate-float absolute -bottom-2 -right-2 w-36 rounded-[1.6rem] border-[6px] border-navy-900 bg-white shadow-[var(--shadow-lift)] sm:-right-6 sm:w-44 lg:-bottom-4">
        <div className="rounded-t-[1.1rem] bg-navy px-3 pb-2.5 pt-3">
          <p className="flex items-center gap-1.5 text-[10px] font-semibold text-white"><Headphones className="size-3 text-gold" /> Student support</p>
          <p className="flex items-center gap-1 text-[9px] text-green-300"><span className="size-1.5 rounded-full bg-green-400" /> Online 24×7</p>
        </div>
        <div className="grid gap-1.5 p-2.5 text-[9px] leading-snug">
          <p className="ml-auto max-w-[85%] rounded-xl rounded-br-sm bg-royal px-2 py-1.5 text-white">Can I take my exam on Sunday?</p>
          <p className="max-w-[90%] rounded-xl rounded-bl-sm bg-surface px-2 py-1.5 text-ink">Yes! Pick a Saturday or Sunday slot from your dashboard.</p>
          <p className="ml-auto max-w-[70%] rounded-xl rounded-br-sm bg-royal px-2 py-1.5 text-white">Great, thanks!</p>
        </div>
      </div>
    </figure>
  );
}
