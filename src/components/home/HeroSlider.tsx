"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { SLIDE_INTERVAL, useLoopSlider } from "../useLoopSlider";
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

export type Slide = {
  image: string;
  /** CSS object-position for the photo, e.g. "70% 30%" (keeps faces clear of the text). */
  position?: string;
  eyebrow: string;
  title: string;
  highlight: string;
  text: string;
  points: string[];
  cta: { label: string; href: string };
};

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Full-width hero slider. Photos and text slide in from the right together,
 * on a steady timer shown by a progress bar. Swipe, arrow keys, dots and a
 * pause button work; reduced-motion users get no auto-rotation (WCAG 2.2.2).
 */
export default function HeroSlider({ slides, trust }: { slides: Slide[]; trust?: React.ReactNode }) {
  const [paused, setPaused] = useState(false);
  const loop = useLoopSlider(slides.length, { paused });
  const index = loop.active;
  const photos = slides.length > 1 ? [...slides, slides[0]] : slides;
  const touchX = useRef<number | null>(null);
  const autoplay = !paused && !loop.reduced && slides.length > 1;

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Highlights"
      className="relative isolate overflow-hidden bg-navy"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") loop.next();
        if (e.key === "ArrowLeft") loop.prev();
      }}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) (dx < 0 ? loop.next : loop.prev)();
        touchX.current = null;
      }}
    >
      {/* Photos */}
      <div aria-hidden className="absolute inset-0 -z-20 overflow-hidden">
        <div className="flex h-full w-full will-change-transform" style={loop.trackStyle} onTransitionEnd={(e) => e.target === e.currentTarget && loop.onTransitionEnd()}>
          {photos.map((s, i) => (
            <div key={i} className="relative h-full w-full shrink-0 overflow-hidden">
              <Image
                src={s.image}
                alt=""
                fill
                priority={i === 0}
                loading={i === 0 ? undefined : "eager"}
                quality={85}
                sizes="100vw"
                style={{ objectPosition: s.position ?? "center" }}
                className={`object-cover ${i === loop.pos && !loop.reduced ? "animate-kenburns" : ""}`}
              />
            </div>
          ))}
        </div>
      </div>
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-navy/90 via-navy/55 to-navy/5" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-linear-to-t from-navy/90 to-transparent" aria-hidden />

      <div className="container-x flex min-h-[600px] flex-col justify-center pb-28 pt-14 sm:min-h-[640px] lg:min-h-[700px] lg:pb-32">
        <div className="grid max-w-3xl">
          {slides.map((s, i) => {
            const active = i === index;
            const Heading = i === 0 ? "h1" : "p";
            return (
              <div
                key={s.title}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${slides.length}`}
                aria-hidden={!active}
                className={`[grid-area:1/1] ${active ? "visible" : "pointer-events-none invisible"}`}
              >
                {/* Each line enters from the right with a small stagger */}
                {[
                  <p key="e" className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-sm text-white backdrop-blur">
                    <span className="size-2 rounded-full bg-gold" aria-hidden /> {s.eyebrow}
                  </p>,
                  <Heading key="h" className="mt-5 font-display text-4xl font-bold leading-[1.08] text-white [text-shadow:0_2px_18px_rgb(0_0_0/0.3)] sm:text-5xl lg:text-6xl">
                    {s.title} <span className="text-gold">{s.highlight}</span>
                  </Heading>,
                  <p key="t" className="mt-5 max-w-2xl text-lg text-slate-100">{s.text}</p>,
                  <ul key="l" className="mt-6 grid max-w-2xl gap-2.5 text-sm text-white sm:grid-cols-2">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-center gap-2">
                        <CheckCircle2 className="size-5 shrink-0 text-gold" aria-hidden /> {p}
                      </li>
                    ))}
                  </ul>,
                  <div key="c" className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <a href={s.cta.href} tabIndex={active ? 0 : -1} className="btn-gold whitespace-nowrap px-7 text-base">
                      {s.cta.label} <ArrowRight className="size-5" aria-hidden />
                    </a>
                    <a href="#enquiry" tabIndex={active ? 0 : -1} className="btn-ghost-light whitespace-nowrap px-7 text-base">
                      Free Career Counselling
                    </a>
                  </div>,
                ].map((el, j) => (
                  <div
                    key={j}
                    style={{ transitionDelay: active ? `${150 + j * 70}ms` : "0ms" }}
                    className={`transition-[opacity,transform] ease-out ${active ? "translate-x-0 opacity-100 duration-700" : "-translate-x-8 opacity-0 duration-300"}`}
                  >
                    {el}
                  </div>
                ))}
              </div>
            );
          })}
        </div>

        {/* Controls */}
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <button type="button" onClick={loop.prev} className="grid size-11 place-items-center rounded-full border border-white/30 text-white transition hover:border-gold hover:bg-white/10" aria-label="Previous slide">
            <ChevronLeft className="size-5" aria-hidden />
          </button>
          <button type="button" onClick={loop.next} className="grid size-11 place-items-center rounded-full border border-white/30 text-white transition hover:border-gold hover:bg-white/10" aria-label="Next slide">
            <ChevronRight className="size-5" aria-hidden />
          </button>
          <div className="flex items-center">
            {slides.map((s, i) => {
              const on = i === index;
              return (
                <button key={s.title} type="button" onClick={() => loop.goTo(i)} aria-label={`Show slide ${i + 1}`} aria-current={on ? "true" : undefined} className="grid h-11 place-items-center px-1">
                  <span className={`relative block h-1.5 overflow-hidden rounded-full transition-all duration-300 ${on ? "w-12 bg-white/30" : "w-5 bg-white/40 hover:bg-white/70"}`}>
                    {on && (
                      <span
                        key={index}
                        className={`absolute inset-0 rounded-full bg-gold ${autoplay ? "animate-slide-progress" : ""}`}
                        style={autoplay ? { animationDuration: `${SLIDE_INTERVAL}ms` } : undefined}
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="ml-1 font-display text-sm tabular-nums text-white/80" aria-hidden>
            <span className="text-lg font-bold text-white">{pad(index + 1)}</span> / {pad(slides.length)}
          </p>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="grid size-11 place-items-center rounded-full text-white/80 hover:text-white"
            aria-label={paused ? "Play slideshow" : "Pause slideshow"}
          >
            {paused ? <Play className="size-4" aria-hidden /> : <Pause className="size-4" aria-hidden />}
          </button>
        </div>

        {trust}
      </div>
    </section>
  );
}
