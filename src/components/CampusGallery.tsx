"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { CampusPhoto } from "@/data/colleges";

/** Bento layout: a large first photo, the rest filling the grid with no gaps. */
function tileSpan(i: number, n: number) {
  if (i === 0) return "col-span-2 row-span-2";
  if (n === 3) return "col-span-2"; // two wide photos stacked beside the big one
  if (n === 4 && i === 3) return "col-span-2"; // bottom-right, fills the row
  return "";
}

/** Campus photo grid with a keyboard-accessible full-screen viewer. */
export default function CampusGallery({ photos, name }: { photos: CampusPhoto[]; name: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);

  const close = useCallback(() => {
    setOpen(null);
    lastTrigger.current?.focus();
  }, []);
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + photos.length) % photos.length)), [photos.length]);

  useEffect(() => {
    if (open === null) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, close, step]);

  const credits = Array.from(new Map(photos.filter((p) => p.credit).map((p) => [p.credit!, p])).values());

  return (
    <>
      <ul className="grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[200px] lg:grid-cols-4">
        {photos.map((p, i) => (
          <li
            key={p.src}
            data-reveal="zoom"
            style={{ "--reveal-delay": `${i * 90}ms` } as React.CSSProperties}
            className={tileSpan(i, photos.length)}
          >
            <button
              type="button"
              onClick={(e) => {
                lastTrigger.current = e.currentTarget;
                setOpen(i);
              }}
              className="group relative block size-full overflow-hidden rounded-2xl bg-navy shadow-sm"
              aria-label={`View larger: ${p.alt}`}
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes={i === 0 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"}
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <span className="absolute inset-0 bg-linear-to-t from-navy/80 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-100" aria-hidden />
              <span className="absolute bottom-3 left-3 right-12 text-left text-sm font-semibold leading-snug text-white">{p.alt}</span>
              <span className="absolute bottom-3 right-3 grid size-8 place-items-center rounded-full bg-white/20 text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100" aria-hidden>
                <Expand className="size-4" />
              </span>
            </button>
          </li>
        ))}
      </ul>

      {credits.length > 0 && (
        <p className="mt-4 text-xs text-muted">
          {credits.map((p, i) => (
            <span key={p.credit}>
              {i > 0 && " · "}
              {p.creditUrl ? (
                <a href={p.creditUrl} target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:text-royal hover:underline">
                  {p.credit}
                </a>
              ) : (
                p.credit
              )}
            </span>
          ))}
        </p>
      )}

      {open !== null && (
        <div role="dialog" aria-modal="true" aria-label={`${name} campus photos`} className="fixed inset-0 z-[100] flex items-center justify-center bg-navy-900/95 p-4 backdrop-blur-sm">
          <button type="button" className="absolute inset-0 cursor-default" aria-label="Close viewer" tabIndex={-1} onClick={close} />
          <figure className="relative z-10 w-full max-w-5xl">
            <div className="relative aspect-[3/2] w-full overflow-hidden rounded-2xl bg-navy">
              <Image src={photos[open].src} alt={photos[open].alt} fill sizes="100vw" className="object-contain" priority />
            </div>
            <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm text-slate-200">
              <span className="font-semibold text-white">{photos[open].alt}</span>
              <span className="text-xs text-slate-400">
                {open + 1} / {photos.length}
                {photos[open].credit ? ` · ${photos[open].credit}` : ""}
              </span>
            </figcaption>
          </figure>
          <button ref={closeRef} type="button" onClick={close} className="absolute right-4 top-4 z-20 grid size-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" aria-label="Close">
            <X className="size-5" aria-hidden />
          </button>
          {photos.length > 1 && (
            <>
              <button type="button" onClick={() => step(-1)} className="absolute left-3 top-1/2 z-20 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" aria-label="Previous photo">
                <ChevronLeft className="size-6" aria-hidden />
              </button>
              <button type="button" onClick={() => step(1)} className="absolute right-3 top-1/2 z-20 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" aria-label="Next photo">
                <ChevronRight className="size-6" aria-hidden />
              </button>
            </>
          )}
        </div>
      )}
    </>
  );
}
