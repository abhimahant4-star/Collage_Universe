"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Award, ChevronLeft, ChevronRight, GraduationCap, Star, X } from "lucide-react";

export type ReviewCard = {
  name: string;
  programme: string;
  rating: number;
  text: string;
  /** Full portrait photo */
  photo?: string;
  photoAlt?: string;
  badge?: string;
  /** Pre-rendered university logo */
  logo?: React.ReactNode;
  /** Logo of the university the student joined next */
  nextLogo?: React.ReactNode;
};

const initials = (name: string) => name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();

export function Stars({ value, className = "size-4" }: { value: number; className?: string }) {
  return (
    <span className="flex gap-0.5" role="img" aria-label={`Rated ${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} className={`${className} ${n <= value ? "fill-gold text-gold" : "fill-slate-200 text-slate-200"}`} aria-hidden />
      ))}
    </span>
  );
}

/** Same-size photo area on every card: the whole photo, or a crest with initials when there is none. */
function Portrait({ r }: { r: ReviewCard }) {
  return (
    <div className="relative aspect-4/5 overflow-hidden bg-navy">
      {r.photo ? (
        <Image src={r.photo} alt={r.photoAlt ?? `Photo of ${r.name}`} fill sizes="(min-width: 1280px) 300px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 86vw" className="object-cover object-[50%_15%]" />
      ) : (
        <div className="absolute inset-0 grid place-items-center bg-linear-to-br from-[#eaf1fb] to-[#cfddf1]" aria-hidden>
          <GraduationCap className="absolute -bottom-8 -right-8 size-52 -rotate-12 text-navy/5" />
          <span className="grid size-32 place-items-center rounded-full bg-linear-to-br from-navy to-navy-700 font-display text-5xl font-bold text-gold ring-4 ring-gold ring-offset-6 ring-offset-white">{initials(r.name)}</span>
        </div>
      )}
      {r.badge && (
        <span className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-1.5 bg-gold px-3 py-2 text-xs font-bold text-navy"><Award className="size-4 shrink-0" aria-hidden /> {r.badge}</span>
      )}
    </div>
  );
}

function Person({ r }: { r: ReviewCard }) {
  return (
    <div>
      <p className="text-lg font-bold leading-snug text-navy">{r.name}</p>
      <p className="text-sm leading-snug text-muted">{r.programme}</p>
    </div>
  );
}

/** Swipeable row of matching review cards. "Read full review" opens the whole text in a dialog. */
export default function ReviewCarousel({ items }: { items: ReviewCard[] }) {
  const track = useRef<HTMLUListElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [full, setFull] = useState<ReviewCard | null>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 });
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.querySelector("li");
    if (el && card) el.scrollBy({ left: dir * (card.getBoundingClientRect().width + 20), behavior: "smooth" });
  };
  const show = (r: ReviewCard) => {
    setFull(r);
    dialog.current?.showModal();
  };

  const arrow = "grid size-11 place-items-center rounded-full bg-white text-navy shadow-lg transition-colors hover:bg-gold disabled:bg-white/15 disabled:text-white/50 disabled:shadow-none";
  return (
    <div className="mt-10">
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-lg font-bold text-white sm:text-xl">Student stories</h3>
        <div className="flex gap-2">
          <button type="button" onClick={() => scroll(-1)} disabled={edge.start} aria-label="Previous reviews" className={arrow}><ChevronLeft className="size-5" aria-hidden /></button>
          <button type="button" onClick={() => scroll(1)} disabled={edge.end} aria-label="Next reviews" className={arrow}><ChevronRight className="size-5" aria-hidden /></button>
        </div>
      </div>

      <ul
        ref={track}
        onScroll={update}
        aria-label="Student reviews"
        className="-mx-4 mt-5 flex snap-x snap-mandatory scroll-px-4 gap-5 overflow-x-auto scroll-smooth px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((r) => (
          <li key={r.name} className="w-[86%] shrink-0 snap-start sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)] xl:w-[calc(25%-15px)]">
            <article className="flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-xl">
              <Portrait r={r} />
              <div className="flex flex-1 flex-col border-t-4 border-gold p-5">
                <Person r={r} />
                <div className="mt-2.5"><Stars value={r.rating} /></div>
                <blockquote className={`mt-3 ${r.nextLogo ? "line-clamp-2" : "line-clamp-4"} text-sm leading-6 text-ink`}>“{r.text}”</blockquote>
                {r.nextLogo && <div className="mt-2 flex items-center justify-between gap-3 border-t border-line pt-1">{r.logo}{r.nextLogo}</div>}
                <div className="mt-auto flex items-center justify-between gap-2 pt-4">
                  <button type="button" onClick={() => show(r)} aria-label={`Read ${r.name}'s full review`} className="min-h-10 whitespace-nowrap text-sm font-bold text-royal underline-offset-4 hover:underline">
                    Read more
                  </button>
                  {!r.nextLogo && r.logo}
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label={full ? `Review by ${full.name}` : undefined}
        onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
        className="m-auto w-[min(36rem,calc(100vw-2rem))] overflow-hidden rounded-3xl bg-white p-0 shadow-2xl backdrop:bg-navy-900/75"
      >
        {full && (
          <div className="max-h-[85dvh] overflow-y-auto border-t-4 border-gold p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <Person r={full} />
              <button type="button" onClick={() => dialog.current?.close()} aria-label="Close review" className="grid size-11 shrink-0 place-items-center rounded-full bg-surface text-navy ring-1 ring-line transition-colors hover:bg-gold"><X className="size-5" aria-hidden /></button>
            </div>
            <div className="mt-5 flex items-center justify-between gap-3"><Stars value={full.rating} className="size-5" /><span className="flex flex-wrap items-center justify-end gap-x-5">{full.logo}{full.nextLogo}</span></div>
            <p className="mt-4 whitespace-pre-line text-[15px] leading-7 text-ink">“{full.text}”</p>
          </div>
        )}
      </dialog>
    </div>
  );
}
