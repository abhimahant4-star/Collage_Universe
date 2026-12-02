"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useLoopSlider } from "./useLoopSlider";

/**
 * Background image slider for page headers. Photos slide in from the right
 * (right-to-left), with prev/next, dots and pause controls at the bottom left.
 * Place inside a `relative isolate overflow-hidden` section.
 */
export default function HeroBackdrop({ images, label = "Header photos" }: { images: string[]; label?: string }) {
  const [paused, setPaused] = useState(false);
  const n = images.length;
  const s = useLoopSlider(n, { paused });
  const slides = n > 1 ? [...images, images[0]] : images;

  return (
    <>
      <div aria-hidden className="absolute inset-0 -z-20 overflow-hidden">
        <div className="flex h-full w-full" style={s.trackStyle} onTransitionEnd={(e) => e.target === e.currentTarget && s.onTransitionEnd()}>
          {slides.map((src, i) => (
            <div key={i} className="relative h-full w-full shrink-0 overflow-hidden">
              <Image
                src={src}
                alt=""
                fill
                priority={i === 0}
                sizes="100vw"
                className={`object-cover ${i === s.pos && !s.reduced ? "animate-kenburns" : ""}`}
              />
            </div>
          ))}
        </div>
      </div>

      {n > 1 && (
        <div className="pointer-events-none absolute inset-x-0 bottom-4 z-10">
          <div className="container-x">
            <div role="group" aria-label={label} className="pointer-events-auto inline-flex items-center gap-1 rounded-full border border-white/15 bg-navy/50 p-1 backdrop-blur-md">
              <button type="button" onClick={s.prev} className="grid size-9 place-items-center rounded-full text-white hover:bg-white/15" aria-label="Previous photo">
                <ChevronLeft className="size-4" aria-hidden />
              </button>
              {images.map((src, i) => (
                <button
                  key={src + "dot" + i}
                  type="button"
                  onClick={() => s.goTo(i)}
                  aria-label={`Show photo ${i + 1}`}
                  aria-current={i === s.active ? "true" : undefined}
                  className="grid h-9 place-items-center px-0.5"
                >
                  <span className={`block h-1.5 rounded-full transition-all ${i === s.active ? "w-7 bg-gold" : "w-3 bg-white/45 hover:bg-white/75"}`} />
                </button>
              ))}
              <button type="button" onClick={s.next} className="grid size-9 place-items-center rounded-full text-white hover:bg-white/15" aria-label="Next photo">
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
