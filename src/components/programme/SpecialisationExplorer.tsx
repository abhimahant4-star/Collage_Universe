"use client";
import Image from "next/image";
import { useId, useRef, useState } from "react";
import { ArrowRight, BookOpen, ChevronRight } from "lucide-react";

export type Specialisation = { name: string; photo: string; electives: { sem: string; subjects: string[] }[] };

/** Pick a specialisation on the left, see its elective subjects on the right (below on phones). */
export default function SpecialisationExplorer({ items }: { items: Specialisation[] }) {
  const [active, setActive] = useState(0);
  const id = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(e: React.KeyboardEvent) {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    const next = step ? (active + step + items.length) % items.length : e.key === "Home" ? 0 : e.key === "End" ? items.length - 1 : -1;
    if (next < 0) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className={`mt-10 grid grid-cols-1 gap-5 lg:gap-6 ${items.length > 8 ? "lg:grid-cols-[1.25fr_1fr]" : "lg:grid-cols-[1fr_1.4fr]"}`}>
      <div
        role="tablist"
        aria-label="Specialisations"
        onKeyDown={onKeyDown}
        className={`min-w-0 max-lg:-mx-4 max-lg:grid max-lg:auto-cols-max max-lg:grid-flow-col max-lg:gap-2 max-lg:overflow-x-auto max-lg:px-4 max-lg:pb-3 max-lg:[scrollbar-width:none] lg:grid lg:content-start lg:gap-2.5 ${items.length > 8 ? "max-lg:grid-rows-3 lg:grid-cols-2" : "lg:grid-cols-1"}`}
      >
        {items.map((s, i) => (
          <button
            key={s.name}
            ref={(el) => { tabs.current[i] = el; }}
            type="button"
            role="tab"
            id={`${id}-t${i}`}
            aria-selected={i === active}
            aria-controls={`${id}-p${i}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={`flex min-h-11 items-center gap-2.5 rounded-xl border px-3.5 py-2 text-left text-sm font-semibold leading-snug transition-colors lg:min-h-12 ${i === active ? "border-navy bg-navy text-white shadow-md" : "border-line bg-white text-navy hover:border-gold hover:bg-gold-50"}`}
          >
            <span className={`size-2 shrink-0 rotate-45 rounded-[2px] ${i === active ? "bg-gold" : "bg-gold/50"}`} aria-hidden />
            <span className="flex-1">{s.name}</span>
            <ChevronRight className={`size-4 shrink-0 max-lg:hidden ${i === active ? "text-gold" : "text-slate-300"}`} aria-hidden />
          </button>
        ))}
      </div>

      {items.map((s, i) => (
        <div key={s.name} role="tabpanel" id={`${id}-p${i}`} aria-labelledby={`${id}-t${i}`} hidden={i !== active} className="self-start overflow-hidden rounded-3xl border border-line bg-white shadow-[var(--shadow-lift)] lg:sticky lg:top-44">
          <div className="relative h-44 overflow-hidden bg-navy sm:h-52">
            <Image src={s.photo} alt="" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-linear-to-t from-navy-900/95 via-navy-900/40 to-transparent" aria-hidden />
            <div className="absolute inset-x-5 bottom-4 sm:inset-x-6">
              <p className="text-xs font-bold uppercase tracking-wider text-gold">Specialisation</p>
              <h3 className="mt-1 font-display text-2xl font-bold leading-tight text-white">{s.name}</h3>
            </div>
          </div>
          <div className="border-t-[3px] border-gold p-5 sm:p-6">
            <div className="grid gap-5">
              {s.electives.map((e) => (
                <div key={e.sem}>
                  <p className="flex items-center gap-2 text-sm font-bold text-navy"><span className="rounded-full bg-gold px-3 py-0.5 text-xs">Semester {e.sem.replace(/\D/g, "")}</span> Elective subjects</p>
                  <ul className="mt-3 grid gap-x-5 gap-y-2.5 sm:grid-cols-2">
                    {e.subjects.map((x) => <li key={x} className="flex gap-2.5 text-sm font-medium leading-snug text-ink"><BookOpen className="size-4 shrink-0 text-gold-600" aria-hidden /> {x}</li>)}
                  </ul>
                </div>
              ))}
            </div>
            <a href="#enquiry" className="btn-gold mt-6 w-full sm:w-auto">Ask about this specialisation <ArrowRight className="size-4" aria-hidden /></a>
          </div>
        </div>
      ))}
    </div>
  );
}
