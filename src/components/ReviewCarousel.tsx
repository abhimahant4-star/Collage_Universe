"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { BadgeCheck, ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";

export type ReviewCard = {
  name: string;
  detail?: string;
  programme: string;
  rating: number;
  text: string;
  photo?: string;
  cover?: string;
  coverAlt?: string;
  badge?: string;
  /** Background photo for cards without the student's own photo */
  headerPhoto?: string;
  /** Pre-rendered university logo */
  logo?: React.ReactNode;
};

const AVATAR_COLOURS = ["bg-royal text-white", "bg-gold text-navy", "bg-emerald-600 text-white", "bg-rose-600 text-white", "bg-violet-600 text-white", "bg-sky-600 text-white"];
const HEADER_PHOTOS = ["1790339613413-4908b5e9faff", "1790339611806-1f50a1c443a6", "1790339614314-9514a4e40628", "1635246550194-11af93a2763f", "1682962232755-f1d051ddb638"];
const initials = (name: string) => name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();

function Stars({ value }: { value: number }) {
  return (
    <span className="flex gap-0.5" role="img" aria-label={`Rated ${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} className={`size-4 ${n <= value ? "fill-gold text-gold" : "fill-slate-200 text-slate-200"}`} aria-hidden />
      ))}
    </span>
  );
}

function Card({ r, i }: { r: ReviewCard; i: number }) {
  const [open, setOpen] = useState(false);
  const long = r.text.length > 200;
  return (
    <article className="group relative flex h-full flex-col rounded-2xl bg-white p-5 shadow-xl ring-1 ring-white/10">
      <span className="absolute inset-x-5 top-0 z-10 h-1 rounded-b-full bg-linear-to-r from-gold to-amber-500" aria-hidden />

      {r.cover ? (
        <div className="relative -mx-5 -mt-5 mb-4 h-40 overflow-hidden rounded-t-2xl">
          <Image src={r.cover} alt={r.coverAlt ?? `Photo of ${r.name}`} fill sizes="(min-width: 1024px) 24vw, (min-width: 640px) 50vw, 80vw" className="object-cover object-[center_20%] transition-transform duration-700 group-hover:scale-105" />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-navy/60 to-transparent" aria-hidden />
          {r.badge && <span className="absolute bottom-2.5 left-3 right-3 truncate rounded-full bg-gold px-2.5 py-1 text-center text-[11px] font-bold text-navy">{r.badge}</span>}
        </div>
      ) : (
        <div className="relative -mx-5 -mt-5 mb-4 grid h-40 place-items-center overflow-hidden rounded-t-2xl bg-navy" aria-hidden>
          <Image src={r.headerPhoto ?? `https://images.unsplash.com/photo-${HEADER_PHOTOS[i % HEADER_PHOTOS.length]}?auto=format&fit=crop&w=600&q=70`} alt="" fill sizes="(min-width: 1024px) 24vw, (min-width: 640px) 50vw, 80vw" className="object-cover opacity-35 transition-transform duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-linear-to-br from-navy/70 via-navy/40 to-royal/50" />
          <span className={`relative grid size-18 place-items-center rounded-full font-display text-2xl font-bold shadow-xl ring-4 ring-gold ring-offset-2 ring-offset-navy/40 ${AVATAR_COLOURS[i % AVATAR_COLOURS.length]}`}>
            {initials(r.name)}
          </span>
          <span className="absolute bottom-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur">{r.programme.replace(/^Online /, "")} graduate</span>
        </div>
      )}

      <div className="flex items-center gap-3">
        {r.photo && (
          <span className="relative size-11 shrink-0 overflow-hidden rounded-full ring-2 ring-gold ring-offset-2">
            <Image src={r.photo} alt="" fill sizes="44px" className="object-cover" />
          </span>
        )}
        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold text-navy">{r.name}</p>
          <Stars value={r.rating} />
        </div>
        <Quote className="size-7 shrink-0 text-gold/40" aria-hidden />
      </div>

      {/* Fixed-height text area keeps every card the same size; "Read more" scrolls inside it */}
      <blockquote className={`mt-3 h-30 pr-1 text-sm leading-6 text-ink ${open ? "overflow-y-auto" : "line-clamp-5 overflow-hidden"}`} tabIndex={open ? 0 : undefined}>
        “{r.text}”
      </blockquote>
      <div className="mt-1.5 h-6">
        {long && (
          <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} className="text-sm font-semibold text-royal hover:underline">
            {open ? "Show less" : "Read more"}
          </button>
        )}
      </div>

      <div className="mt-3 flex items-center justify-between gap-2 border-t border-line pt-3">
        <span className="inline-flex min-w-0 items-center gap-1 truncate rounded-full bg-gold-50 px-2.5 py-1 text-[11px] font-semibold text-amber-900">
          <BadgeCheck className="size-3.5 shrink-0 text-success" aria-hidden /> <span className="truncate">{r.programme}</span>
        </span>
        <span className="shrink-0 [&_img]:max-h-5">{r.logo}</span>
      </div>
    </article>
  );
}

/** Horizontal, swipeable row of review cards with arrow buttons. */
export default function ReviewCarousel({ items }: { items: ReviewCard[] }) {
  const track = useRef<HTMLUListElement>(null);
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
    if (!el) return;
    const card = el.querySelector("li");
    const step = card ? card.getBoundingClientRect().width + 20 : el.clientWidth;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <div className="mt-12">
      <ul
        ref={track}
        onScroll={update}
        aria-label="Student reviews"
        className="-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-4 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((r, i) => (
          <li key={r.name} className="w-[78%] shrink-0 snap-start sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)] xl:w-[calc(25%-15px)]">
            <Card r={r} i={i} />
          </li>
        ))}
      </ul>
      <div className="mt-4 flex items-center justify-center gap-3">
        <button type="button" onClick={() => scroll(-1)} disabled={edge.start} aria-label="Previous reviews" className="grid size-11 place-items-center rounded-full border border-white/30 text-white transition hover:border-gold hover:bg-white/10 disabled:opacity-30">
          <ChevronLeft className="size-5" aria-hidden />
        </button>
        <span className="text-sm text-slate-300">Swipe or use the arrows to see all {items.length} reviews</span>
        <button type="button" onClick={() => scroll(1)} disabled={edge.end} aria-label="Next reviews" className="grid size-11 place-items-center rounded-full border border-white/30 text-white transition hover:border-gold hover:bg-white/10 disabled:opacity-30">
          <ChevronRight className="size-5" aria-hidden />
        </button>
      </div>
    </div>
  );
}
