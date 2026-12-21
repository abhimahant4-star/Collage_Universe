"use client";

import Image from "next/image";
import { createContext, useContext, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useLoopSlider, usePhotoReach } from "./useLoopSlider";

export type HeroCaptionItem = { title: string; text?: string };

type SliderState = ReturnType<typeof useLoopSlider> & { n: number; paused: boolean; setPaused: (v: boolean | ((p: boolean) => boolean)) => void };
const SlideCtx = createContext<SliderState | null>(null);

/**
 * Shares one slider between the photo backdrop and the caption text, so the
 * words change together with each photo. Wrap a header section in it.
 */
export function HeroSlides({ count, children }: { count: number; children: React.ReactNode }) {
  const [paused, setPaused] = useState(false);
  const s = useLoopSlider(count, { paused });
  return <SlideCtx.Provider value={{ ...s, n: count, paused, setPaused }}>{children}</SlideCtx.Provider>;
}

/**
 * Background image slider for page headers. Photos slide in from the right
 * (right-to-left), with prev/next, dots and pause controls at the bottom left.
 * Place inside a `relative isolate overflow-hidden` section. Inside
 * <HeroSlides> it follows the shared slider; on its own it runs by itself.
 */
export default function HeroBackdrop({ images, label = "Header photos" }: { images: string[]; label?: string }) {
  const ctx = useContext(SlideCtx);
  const [ownPaused, setOwnPaused] = useState(false);
  const own = useLoopSlider(ctx ? 1 : images.length, { paused: ownPaused });
  const s = ctx ?? own;
  const paused = ctx ? ctx.paused : ownPaused;
  const setPaused = ctx ? ctx.setPaused : setOwnPaused;
  const n = images.length;
  const reach = usePhotoReach(s.pos);
  const slides = n > 1 ? [...images, images[0]] : images;

  return (
    <>
      <div aria-hidden className="absolute inset-0 -z-20 overflow-hidden">
        <div className="flex h-full w-full" style={s.trackStyle} onTransitionEnd={(e) => e.target === e.currentTarget && s.onTransitionEnd()}>
          {slides.map((src, i) => (
            <div key={i} className="relative h-full w-full shrink-0 overflow-hidden bg-navy">
              {i <= reach && <Image
                src={src}
                alt=""
                fill
                priority={i === 0}
                loading={i === 0 ? undefined : "eager"}
                quality={85}
                sizes="100vw"
                className={`object-cover ${i === s.pos && !s.reduced ? "animate-kenburns" : ""}`}
              />}
            </div>
          ))}
        </div>
      </div>

      {n > 1 && (
        <div className="pointer-events-none absolute inset-x-0 bottom-4 z-10">
          <div className="container-x">
            <div role="group" aria-label={label} className="pointer-events-auto inline-flex items-center gap-1 rounded-full border border-white/15 bg-navy/50 p-1 backdrop-blur-md">
              <button type="button" onClick={s.prev} className="grid size-9 place-items-center rounded-full text-white hover:bg-white/15" aria-label="Previous slide">
                <ChevronLeft className="size-4" aria-hidden />
              </button>
              {images.map((src, i) => (
                <button
                  key={src + "dot" + i}
                  type="button"
                  onClick={() => s.goTo(i)}
                  aria-label={`Show slide ${i + 1}`}
                  aria-current={i === s.active ? "true" : undefined}
                  className="grid h-9 min-w-6 place-items-center px-1"
                >
                  <span className={`block h-1.5 rounded-full transition-all ${i === s.active ? "w-7 bg-gold" : "w-3 bg-white/45 hover:bg-white/75"}`} />
                </button>
              ))}
              <button type="button" onClick={s.next} className="grid size-9 place-items-center rounded-full text-white hover:bg-white/15" aria-label="Next slide">
                <ChevronRight className="size-4" aria-hidden />
              </button>
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                className="grid size-9 place-items-center rounded-full text-white/80 hover:bg-white/15 hover:text-white"
                aria-label={paused ? "Play slideshow" : "Pause slideshow"}
              >
                {paused ? <Play className="size-3.5" aria-hidden /> : <Pause className="size-3.5" aria-hidden />}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/** Text that changes with each slide (must be inside <HeroSlides>). */
export function HeroCaption({ items, className = "" }: { items: HeroCaptionItem[]; className?: string }) {
  const ctx = useContext(SlideCtx);
  const active = ctx ? ctx.active % items.length : 0;
  return (
    <div className={`grid ${className}`}>
      {items.map((c, i) => {
        const on = i === active;
        return (
          <div
            key={c.title + i}
            aria-hidden={!on}
            className={`[grid-area:1/1] transition-all duration-700 ease-out ${on ? "translate-x-0 opacity-100" : "pointer-events-none translate-x-10 opacity-0"}`}
          >
            <p className="flex items-center gap-2 font-display text-xl font-bold text-gold [text-shadow:0_2px_12px_rgb(0_0_0/0.35)] sm:text-2xl">
              <span className="h-0.5 w-8 shrink-0 bg-gold" aria-hidden /> {c.title}
            </p>
            {c.text && <p className="mt-3 max-w-2xl text-lg text-white/90 [text-shadow:0_1px_10px_rgb(0_0_0/0.4)]">{c.text}</p>}
          </div>
        );
      })}
    </div>
  );
}
