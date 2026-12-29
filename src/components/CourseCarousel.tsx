"use client";

import Image from "next/image";
import { isTallLogo } from "@/lib/logos";
import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { BadgePercent, ChevronDown, ChevronLeft, ChevronRight, Clock, IndianRupee, Layers, LayoutGrid } from "lucide-react";

export type CourseCard = {
  id: string;
  /** Details page, or the fee table when a course has no page of its own. */
  href: string;
  hrefLabel: string;
  title: string;
  name: string;
  level: "Postgraduate" | "Undergraduate" | "Diploma";
  duration: string;
  /** Total credits, where the university publishes them. */
  credits?: string;
  image: string;
  offer?: string;
  fee?: { value: string; old?: string; note: string };
  universities: { slug: string; name: string; logo?: string }[];
  /** Longer facts behind "Eligibility & details". */
  details?: { label: string; text: string }[];
};

const LEVELS = [
  { key: "Postgraduate", short: "PG" },
  { key: "Undergraduate", short: "UG" },
  { key: "Diploma", short: "Diploma" },
] as const;

const AUTOPLAY = 4500;

/** The title link is stretched over the whole card, so a click anywhere opens the course; the buttons sit above it. */
function Card({ c }: { c: CourseCard }) {
  return (
    <article className="group/card relative flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-[var(--shadow-lift)] ring-1 ring-line transition-shadow hover:ring-2 hover:ring-gold">
      <div className="relative aspect-[16/9] shrink-0 overflow-hidden">
        <Image src={c.image} alt="" fill sizes="(min-width: 640px) 420px, 82vw" className="object-cover" />
        <span className="absolute bottom-0 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-t-2xl bg-gold px-5 py-2 text-sm font-bold text-navy">Admission Open</span>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display text-2xl font-bold leading-tight text-navy">
          <Link href={c.href} draggable={false} className="transition-colors after:absolute after:inset-0 after:z-[1] after:rounded-3xl group-hover/card:text-royal">{c.title}</Link>
        </h3>
        {!c.title.includes(c.name) && <p className="mt-1 text-sm text-muted">{c.name}</p>}
        <ul className="mt-4 flex flex-wrap items-center gap-1.5" aria-label="Offered by">
          {c.universities.map((u) => (
            <li key={u.slug} className="flex h-11 items-center pr-2">
              {u.logo ? (
                // eslint-disable-next-line @next/next/no-img-element -- official university logo
                <img src={u.logo} alt={u.name} title={u.name} className={`${isTallLogo(u.logo) ? "h-11 max-w-[116px]" : "h-7 max-w-[104px]"} w-auto object-contain`} loading="lazy" />
              ) : (
                <span className="text-xs font-semibold text-navy">{u.name}</span>
              )}
            </li>
          ))}
        </ul>
        <ul className="mt-4 grid gap-2 text-sm text-ink">
          <li className="flex items-center gap-2"><Clock className="size-4 shrink-0 text-royal" aria-hidden /> <span><strong>Duration:</strong> {c.duration}</span></li>
          {c.credits && <li className="flex items-center gap-2"><Layers className="size-4 shrink-0 text-royal" aria-hidden /> <span><strong>Credits:</strong> {c.credits}</span></li>}
          <li className="flex items-start gap-2">
            <IndianRupee className="mt-0.5 size-4 shrink-0 text-royal" aria-hidden />
            {c.fee ? (
              <span><strong>Fees:</strong> {c.fee.old && <s className="text-slate-500">{c.fee.old}</s>} <strong className="text-base text-navy">{c.fee.value}</strong> {c.fee.note}</span>
            ) : (
              <span><strong>Fees:</strong> on request</span>
            )}
          </li>
          {c.offer && <li className="flex items-center gap-2 font-semibold text-green-800"><BadgePercent className="size-4 shrink-0" aria-hidden /> {c.offer}</li>}
        </ul>
        {c.details?.length ? (
          <details className="group mt-3 text-sm">
            <summary className="relative z-[2] flex min-h-10 w-fit cursor-pointer list-none items-center gap-1 font-semibold text-royal [&::-webkit-details-marker]:hidden">
              Eligibility & details <ChevronDown className="size-4 transition-transform group-open:rotate-180" aria-hidden />
            </summary>
            <dl className="mt-1 grid gap-2">
              {c.details.map((d) => (
                <div key={d.label}><dt className="font-semibold text-navy">{d.label}</dt><dd className="text-muted">{d.text}</dd></div>
              ))}
            </dl>
          </details>
        ) : null}
        <div className="mt-auto grid grid-cols-2 gap-3 pt-5">
          <Link href={c.href} className="btn-primary relative z-[2] px-2" aria-label={`${c.hrefLabel}: ${c.title}`}>{c.hrefLabel}</Link>
          <a href="#enquiry" className="btn-outline relative z-[2] border-navy px-2" aria-label={`Apply for ${c.title}`}>Apply Now</a>
        </div>
      </div>
    </article>
  );
}

/** Looping row of course cards: the middle card is full size, its neighbours sit smaller on both sides. */
function Carousel({ courses, label }: { courses: CourseCard[]; label: string }) {
  const n = courses.length;
  const [[active, prev], setPos] = useState([0, 0]);
  const [inView, setInView] = useState(false);
  const [taken, setTaken] = useState(false); // the visitor moved it: stop moving by itself
  const [hover, setHover] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const go = useCallback((d: number) => setPos(([a]) => [(a + d + n) % n, a]), [n]);
  const move = (d: number) => { setTaken(true); go(d); };

  // Move by itself only while on screen, and never for reduced-motion users.
  useEffect(() => {
    if (n < 3 || !box.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver((entries) => setInView(entries[entries.length - 1].isIntersecting), { threshold: 0.35 });
    io.observe(box.current);
    return () => io.disconnect();
  }, [n]);
  useEffect(() => {
    if (!inView || taken || hover) return;
    const t = setTimeout(() => go(1), AUTOPLAY);
    return () => clearTimeout(t);
  }, [inView, taken, hover, active, go]);

  const half = Math.floor(n / 2);
  const offset = (i: number, a: number) => (n < 3 ? i - a : ((i - a + n + half) % n) - half);
  const arrow = "grid size-12 place-items-center rounded-full bg-white text-navy shadow-lg ring-1 ring-line transition-colors hover:bg-gold";

  return (
    <div
      ref={box}
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (n > 1 && Math.abs(dx) > 45) move(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      <div className="relative">
        <ul className="mx-auto grid w-[min(82vw,420px)]">
          {courses.map((c, i) => {
            const o = offset(i, active);
            const wrapped = Math.abs(o - offset(i, prev)) > n / 2; // jumping from one end to the other
            const shown = Math.abs(o) <= (n < 5 ? 1 : 2);
            return (
              <li
                key={c.id}
                aria-hidden={o !== 0}
                className="relative [grid-area:1/1]"
                style={{
                  transform: `translateX(${o * (Math.abs(o) > 1 ? 96.5 : 100)}%) scale(${o === 0 ? 1 : 0.86})`,
                  opacity: shown ? 1 : 0,
                  visibility: shown ? "visible" : "hidden",
                  zIndex: 10 - Math.abs(o),
                  transition: wrapped ? "opacity 300ms" : "transform 600ms cubic-bezier(0.65,0,0.35,1), opacity 300ms",
                }}
              >
                <div inert={o !== 0} className="h-full"><Card c={c} /></div>
                {o !== 0 && shown && (
                  // Side cards: on larger screens a click opens the course, on phones (only an edge shows) it moves to the middle.
                  <>
                    <Link href={c.href} tabIndex={-1} draggable={false} className="absolute inset-0 rounded-3xl bg-navy/10 transition-colors hover:bg-transparent max-md:hidden" aria-label={`${c.hrefLabel}: ${c.title}`} />
                    <button type="button" tabIndex={-1} onClick={() => move(o)} className="absolute inset-0 rounded-3xl bg-navy/10 md:hidden" aria-label={`Show ${c.title}`} />
                  </>
                )}
              </li>
            );
          })}
        </ul>
        {n > 1 && (
          <>
            <button type="button" onClick={() => move(-1)} aria-label="Previous course" className={`${arrow} absolute left-[calc(50%-258px)] top-1/2 z-20 max-md:hidden`}><ChevronLeft className="size-6" aria-hidden /></button>
            <button type="button" onClick={() => move(1)} aria-label="Next course" className={`${arrow} absolute left-[calc(50%+210px)] top-1/2 z-20 max-md:hidden`}><ChevronRight className="size-6" aria-hidden /></button>
          </>
        )}
      </div>
      {n > 1 && (
        <div className="mt-6 flex items-center justify-center gap-5">
          <button type="button" onClick={() => move(-1)} aria-label="Previous course" className={`${arrow} md:hidden`}><ChevronLeft className="size-6" aria-hidden /></button>
          <p className="font-semibold tabular-nums text-navy">{active + 1} <span className="font-normal text-muted">of {n}</span></p>
          <button type="button" onClick={() => move(1)} aria-label="Next course" className={`${arrow} md:hidden`}><ChevronRight className="size-6" aria-hidden /></button>
        </div>
      )}
    </div>
  );
}

/**
 * Course section body: level tabs, the course carousel, and a "view all" grid.
 * Sits on a dark band that ends halfway down the cards.
 */
export default function CourseCarousel({ courses, children }: { courses: CourseCard[]; children?: React.ReactNode }) {
  const uid = useId();
  const tabs = LEVELS.filter((l) => courses.some((c) => c.level === l.key));
  const [tab, setTab] = useState<string>(tabs[0]?.key ?? "");
  const [all, setAll] = useState(false);
  const list = courses.filter((c) => c.level === tab);

  return (
    <div>
      <div role="tablist" aria-label="Programme level" className="mx-auto flex w-fit max-w-full gap-1 overflow-x-auto rounded-full bg-white p-1.5 shadow-sm">
        {tabs.map((t) => {
          const on = t.key === tab;
          return (
            <button
              key={t.key}
              id={`${uid}-${t.key}`}
              role="tab"
              type="button"
              aria-selected={on}
              aria-controls={`${uid}-panel`}
              onClick={() => { setTab(t.key); setAll(false); }}
              className={`min-h-11 shrink-0 rounded-full px-4 text-sm font-semibold transition-colors sm:px-7 ${on ? "bg-gold text-navy" : "text-muted hover:text-navy"}`}
            >
              <span className="sm:hidden">{t.short}</span>
              <span className="hidden sm:inline">{t.key}</span>
              <span className={`ml-2 rounded-full px-1.5 text-xs ${on ? "bg-white/60" : "bg-surface"}`}>{courses.filter((c) => c.level === t.key).length}</span>
            </button>
          );
        })}
      </div>

      <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-${tab}`} className="mt-9">
        {all ? (
          <ul className="container-x grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((c) => <li key={c.id}><Card c={c} /></li>)}
          </ul>
        ) : (
          <Carousel key={tab} courses={list} label={`${tab} courses`} />
        )}
      </div>

      <div className="container-x mt-6 flex flex-wrap items-center justify-center gap-3">
        {list.length > 3 && (
          <button type="button" onClick={() => setAll((v) => !v)} aria-expanded={all} aria-controls={`${uid}-panel`} className="btn-outline">
            <LayoutGrid className="size-4" aria-hidden /> {all ? "Back to slider" : `View all ${list.length} courses`}
          </button>
        )}
        {children}
      </div>
    </div>
  );
}
