"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

export type Slide = {
  image: string;
  eyebrow: string;
  title: string;
  highlight: string;
  text: string;
  points: string[];
  cta: { label: string; href: string };
};

const INTERVAL = 6000;

/**
 * Full-width hero slider: photos cross-fade with a slow zoom ("Ken Burns").
 * Pauses on hover/focus and with the pause button; never auto-rotates for
 * reduced-motion users (WCAG 2.2.2).
 */
export default function HeroSlider({ slides, bottom }: { slides: Slide[]; bottom?: React.ReactNode }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const reduced = useRef(false);

  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced.current) setPaused(true);
  }, []);

  const go = useCallback((i: number) => setIndex((i + slides.length) % slides.length), [slides.length]);

  useEffect(() => {
    if (paused || hovered) return;
    const t = setTimeout(() => go(index + 1), INTERVAL);
    return () => clearTimeout(t);
  }, [index, paused, hovered, go]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Highlights"
      className="relative isolate overflow-hidden bg-navy"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setHovered(true)}
      onBlurCapture={() => setHovered(false)}
    >
      {/* Photos */}
      {slides.map((s, i) => (
        <div key={s.image} aria-hidden className={`absolute inset-0 -z-20 transition-opacity duration-1000 ${i === index ? "opacity-100" : "opacity-0"}`}>
          <Image
            src={s.image}
            alt=""
            fill
            priority={i === 0}
            sizes="100vw"
            className={`object-cover ${i === index ? "animate-kenburns" : ""}`}
          />
        </div>
      ))}
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-navy/95 via-navy/75 to-navy/20" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-linear-to-t from-navy/90 to-transparent" aria-hidden />

      <div className="container-x flex min-h-[600px] flex-col justify-center pb-40 pt-16 sm:min-h-[640px] lg:min-h-[680px] lg:pb-44">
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
                className={`[grid-area:1/1] transition-[opacity,transform,visibility] ${active ? "visible translate-y-0 opacity-100 delay-300 duration-700" : "pointer-events-none invisible translate-y-4 opacity-0 duration-300"}`}
              >
                <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-sm text-white backdrop-blur">
                  <span className="size-2 rounded-full bg-gold" aria-hidden /> {s.eyebrow}
                </p>
                <Heading className="mt-5 font-display text-4xl font-bold leading-[1.08] text-white sm:text-5xl lg:text-6xl">
                  {s.title} <span className="text-gold">{s.highlight}</span>
                </Heading>
                <p className="mt-5 max-w-2xl text-lg text-slate-100">{s.text}</p>
                <ul className="mt-6 grid max-w-2xl gap-2.5 text-sm text-white sm:grid-cols-2">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-center gap-2">
                      <CheckCircle2 className="size-5 shrink-0 text-gold" aria-hidden /> {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a href={s.cta.href} tabIndex={active ? 0 : -1} className="btn-gold whitespace-nowrap px-7 text-base">
                    {s.cta.label} <ArrowRight className="size-5" aria-hidden />
                  </a>
                  <a href="#enquiry" tabIndex={active ? 0 : -1} className="btn-ghost-light whitespace-nowrap px-7 text-base">
                    Free Career Counselling
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Controls */}
        <div className="mt-10 flex items-center gap-3">
          <button type="button" onClick={() => go(index - 1)} className="grid size-11 place-items-center rounded-full border border-white/30 text-white hover:bg-white/10" aria-label="Previous slide">
            <ChevronLeft className="size-5" aria-hidden />
          </button>
          <button type="button" onClick={() => go(index + 1)} className="grid size-11 place-items-center rounded-full border border-white/30 text-white hover:bg-white/10" aria-label="Next slide">
            <ChevronRight className="size-5" aria-hidden />
          </button>
          <div className="flex items-center">
            {slides.map((s, i) => (
              <button
                key={s.title}
                type="button"
                onClick={() => go(i)}
                aria-label={`Show slide ${i + 1}`}
                aria-current={i === index ? "true" : undefined}
                className="grid h-11 place-items-center px-1"
              >
                <span className={`block h-1.5 rounded-full transition-all ${i === index ? "w-10 bg-gold" : "w-5 bg-white/40 hover:bg-white/70"}`} />
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="grid size-11 place-items-center rounded-full text-white/80 hover:text-white"
            aria-label={paused ? "Play slideshow" : "Pause slideshow"}
          >
            {paused ? <Play className="size-4" aria-hidden /> : <Pause className="size-4" aria-hidden />}
          </button>
        </div>
      </div>

      {bottom && <div className="absolute inset-x-0 bottom-0">{bottom}</div>}
    </section>
  );
}
