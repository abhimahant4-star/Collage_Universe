"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";
import { ArrowRight, Clock, Percent } from "lucide-react";

export type ProgramCard = {
  id: string;
  href: string;
  short: string;
  /** Second option on the same page, e.g. "BBA with Microsoft" */
  variant?: string;
  name: string;
  level: "Postgraduate" | "Undergraduate" | "Diploma";
  duration: string;
  image: string;
  fromFee?: string;
  ebdPct?: number;
  universities: { slug: string; name: string; logo?: string }[];
};

const TABS = [
  { key: "Postgraduate", label: "Postgraduate", short: "PG" },
  { key: "Undergraduate", label: "Undergraduate", short: "UG" },
  { key: "Diploma", label: "Diploma", short: "Diploma" },
] as const;

export default function ProgramExplorer({ programs }: { programs: ProgramCard[] }) {
  const [tab, setTab] = useState<(typeof TABS)[number]["key"]>("Postgraduate");
  const [showAll, setShowAll] = useState(false);
  const uid = useId();
  const tabs = TABS.filter((t) => programs.some((p) => p.level === t.key));
  const all = programs.filter((p) => p.level === tab);
  const list = showAll ? all : all.slice(0, 8);

  return (
    <div>
      <div role="tablist" aria-label="Programme level" className="mx-auto flex w-fit max-w-full gap-1 overflow-x-auto rounded-full bg-white p-1.5 shadow-sm ring-1 ring-line">
        {tabs.map((t) => {
          const active = t.key === tab;
          return (
            <button
              key={t.key}
              id={`${uid}-tab-${t.key}`}
              role="tab"
              type="button"
              aria-selected={active}
              aria-controls={`${uid}-panel`}
              onClick={() => { setTab(t.key); setShowAll(false); }}
              className={`min-h-11 shrink-0 rounded-full px-4 text-sm font-semibold transition-colors sm:px-7 ${active ? "bg-navy text-white" : "text-muted hover:text-navy"}`}
            >
              <span className="sm:hidden">{t.short}</span>
              <span className="hidden sm:inline">{t.label}</span>
              <span className={`ml-2 rounded-full px-1.5 text-xs ${active ? "bg-white/15" : "bg-surface"}`}>
                {programs.filter((p) => p.level === t.key).length}
              </span>
            </button>
          );
        })}
      </div>

      <ul id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${tab}`} className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {list.map((p) => (
          <li key={p.id} className="card card-hover group flex flex-col overflow-hidden">
            <Link href={p.href} className="relative block aspect-[16/10] overflow-hidden" aria-label={`Online ${p.short} — details, syllabus and fees`}>
              <Image src={p.image} alt="" fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-linear-to-t from-navy/80 via-navy/10 to-transparent" aria-hidden />
              {p.ebdPct ? (
                <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-gold px-2.5 py-1 text-xs font-bold text-navy">
                  <Percent className="size-3" aria-hidden /> Up to {p.ebdPct}% early bird discount
                </span>
              ) : null}
              <p className={`absolute bottom-3 left-4 right-4 font-display font-bold leading-tight text-white ${p.short.length > 12 ? "text-xl" : "text-2xl"}`}>Online {p.short}</p>
            </Link>
            <div className="flex flex-1 flex-col p-5">
              <h3 className="font-semibold leading-snug text-navy"><Link href={p.href} className="hover:text-royal">{p.name}</Link></h3>
              {p.variant && <p className="mt-1.5 inline-flex w-fit items-center gap-1 rounded-full bg-gold-50 px-2.5 py-0.5 text-xs font-semibold text-amber-800">+ Also: {p.variant}</p>}
              <p className="mt-2 flex items-center gap-1.5 text-sm text-muted">
                <Clock className="size-4 text-royal" aria-hidden /> {p.duration}
              </p>
              <div className="mt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Offered by</p>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {p.universities.map((u) => (
                    <li key={u.slug}>
                      <Link
                        href={`/universities/${u.slug}#fees`}
                        title={u.name}
                        className="flex h-8 items-center rounded-md bg-white px-2 ring-1 ring-line hover:ring-royal"
                      >
                        {u.logo ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={u.logo} alt={u.name} className="h-5 w-auto max-w-[84px] object-contain" loading="lazy" />
                        ) : (
                          <span className="text-xs font-semibold text-navy">{u.name}</span>
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <Link href={p.href} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-royal hover:underline">View details & syllabus <ArrowRight className="size-3.5" aria-hidden /></Link>
              <div className="mt-auto flex items-end justify-between gap-3 border-t border-line pt-4">
                <p className="text-xs text-muted">
                  {p.fromFee ? (
                    <>
                      Fees from<span className="block font-display text-lg font-bold text-navy">{p.fromFee}</span>per semester
                    </>
                  ) : (
                    "Fee on request"
                  )}
                </p>
                <a href="#enquiry" className="btn-primary min-h-10 px-4 py-2 text-xs" aria-label={`Apply for online ${p.short}`}>
                  Apply Now
                </a>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
        {all.length > 8 && (
          <button type="button" onClick={() => setShowAll((v) => !v)} className="btn-primary" aria-expanded={showAll} aria-controls={`${uid}-panel`}>
            {showAll ? "Show fewer programmes" : `Show all ${all.length} ${tab.toLowerCase()} programmes`}
          </button>
        )}
        <Link href="/universities/cu-online#courses" className="btn-outline">
          Explore CU Online programmes <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
    </div>
  );
}
