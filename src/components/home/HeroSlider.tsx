"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useLoopSlider, usePhotoReach } from "../useLoopSlider";
import AwardMedal from "./AwardMedal";

export type Slide = {
  image: string;
  /** CSS object-position for the photo. */
  position?: string;
  /** Zoom in from the bottom right, to crop a watermark in the photo's top-left corner. */
  cropCorner?: boolean;
  /** Accent for the ribbon (white text sits on it, so keep it dark). */
  accent: string;
  /** Soft background behind the text. */
  tint: string;
  /** Logos shown above the headline. */
  logos: { src: string; alt: string; tag?: string }[];
  kicker: string;
  title: string;
  /** One key line on a coloured ribbon. */
  ribbon: string;
  text: string;
  points: string[];
  /** The one number or grade the slide is about. */
  big: { top: string; value: string; suffix?: string; bottom: string };
  cta: { label: string; href: string };
  note?: string;
};

const INTERVAL = 6000;

/**
 * Homepage hero: poster-style slides (logo, headline, ribbon, one big number)
 * with the campus photo behind, and a fixed enquiry form beside them on desktop.
 * Swipe, arrow keys, dots and a pause button work; reduced-motion users get no
 * auto-rotation (WCAG 2.2.2).
 */
export default function HeroSlider({ slides, form }: { slides: Slide[]; form: React.ReactNode }) {
  const [paused, setPaused] = useState(false);
  const [hold, setHold] = useState(false); // someone is typing in the form
  const loop = useLoopSlider(slides.length, { paused: paused || hold, interval: INTERVAL });
  const track = slides.length > 1 ? [...slides, slides[0]] : slides;
  const reach = usePhotoReach(loop.pos);
  const touchX = useRef<number | null>(null);
  const autoplay = !paused && !hold && !loop.reduced && slides.length > 1;
  const arrow = "grid size-11 place-items-center rounded-full bg-white text-navy shadow-md ring-1 ring-line transition hover:bg-gold";

  return (
    <div className="relative bg-white">
      <section
        aria-roledescription="carousel"
        aria-label="Highlights"
        className="relative overflow-hidden"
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
        <div className="flex will-change-transform" style={loop.trackStyle} onTransitionEnd={(e) => e.target === e.currentTarget && loop.onTransitionEnd()}>
          {track.map((s, i) => {
            const current = i === loop.pos;
            const Heading = i === 0 ? "h1" : "p";
            return (
              <div
                key={i}
                role="group"
                aria-roledescription="slide"
                aria-label={`${(i % slides.length) + 1} of ${slides.length}`}
                aria-hidden={!current}
                inert={!current}
                className="relative isolate flex w-full shrink-0 flex-col overflow-hidden"
                style={{ backgroundColor: s.tint, "--tint": s.tint, "--accent": s.accent } as React.CSSProperties}
              >
                {/* Campus photo: strip on top on phones, right side on larger screens */}
                <div className="relative -z-20 h-48 w-full shrink-0 overflow-hidden sm:absolute sm:inset-y-0 sm:right-0 sm:h-full sm:w-1/2 lg:w-[62%]" aria-hidden>
                  {i <= reach && <Image
                    src={s.image}
                    alt=""
                    fill
                    priority={i === 0}
                    loading={i === 0 ? undefined : "eager"}
                    quality={85}
                    sizes="(min-width: 1024px) 62vw, (min-width: 640px) 50vw, 100vw"
                    style={{ objectPosition: s.position ?? "center" }}
                    className={`object-cover ${s.cropCorner ? "origin-bottom-right scale-[1.22]" : ""}`}
                  />}
                  <div className="absolute inset-0 bg-linear-to-t from-(--tint) to-transparent to-45% sm:from-navy/45 sm:to-50%" />
                </div>
                {/* Curved panel behind the text, edged in the accent colour and gold */}
                <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-y-0 left-0 -z-10 hidden h-full w-[80%] sm:block lg:w-[66%] xl:w-[58%]" aria-hidden>
                  <path d="M0 0H92C104 32 78 62 90 100H0Z" fill="#f4b942" />
                  <path d="M0 0H90.6C102.600 32 76.600 62 88 100H0Z" fill={s.accent} />
                  <path d="M0 0H88.5C100.500 32 74.500 62 85 100H0Z" fill={s.tint} />
                </svg>
                <div className="absolute inset-y-0 left-0 -z-10 hidden w-1/3 opacity-[0.13] [background:radial-gradient(var(--accent)_1.3px,transparent_1.5px)_0_0/18px_18px] [mask-image:linear-gradient(to_right,black,transparent)] sm:block" aria-hidden />

                <div className="container-x flex flex-1 items-center pb-20 pt-3 sm:pb-20 sm:pt-7 xl:[@media(max-height:780px)]:pb-[4.25rem] xl:[@media(max-height:780px)]:pt-4">
                  <div className="grid w-full items-center gap-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-8 xl:pr-[420px] 2xl:pr-[372px]">
                    <div className={`min-w-0 lg:max-xl:max-w-[490px] ${current ? "slide-in" : ""}`}>
                      <ul className="flex flex-wrap items-center gap-2">
                        {s.logos.map((l) => (
                          <li key={l.src} className="flex h-12 items-center rounded-xl bg-white px-3 shadow-sm ring-1 ring-line">
                            {/* eslint-disable-next-line @next/next/no-img-element -- official logos */}
                            <img src={l.src} alt={l.alt} className={`w-auto object-contain ${l.tag ? "h-10 max-w-[150px]" : "h-8 max-w-[140px]"}`} />
                            {l.tag && <span className="ml-2 border-l-2 border-line pl-2 text-xs font-bold text-navy">{l.tag}</span>}
                          </li>
                        ))}
                      </ul>
                      <p className="mt-4 text-sm font-bold uppercase tracking-[0.12em] text-(--accent)">{s.kicker}</p>
                      <Heading className="mt-1.5 text-balance font-display text-[2rem] font-bold lining-nums leading-[1.1] text-navy sm:text-4xl xl:text-[2.9rem]">{s.title}</Heading>
                      <p className="mt-3 w-fit rounded-lg bg-(--accent) px-4 py-1.5 text-base shadow-md font-bold text-white sm:text-lg">{s.ribbon}</p>
                      <p className="mt-3 max-w-xl text-ink max-sm:hidden sm:text-lg xl:[@media(max-height:780px)]:hidden">{s.text}</p>
                      <ul className="mt-4 grid max-w-xl gap-x-5 gap-y-2 text-sm font-medium text-navy min-[420px]:grid-cols-2">
                        {s.points.map((p) => (
                          <li key={p} className="flex items-start gap-2">
                            <CheckCircle2 className="mt-px size-5 shrink-0 text-(--accent)" aria-hidden /> {p}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-3">
                        <a href={s.cta.href} className="btn-gold px-6">
                          {s.cta.label} <ArrowRight className="size-5" aria-hidden />
                        </a>
                        <a href="#enquiry" className="btn-outline bg-white px-6 xl:hidden">Free counselling</a>
                        {s.note && <p className="text-xs text-muted">{s.note}</p>}
                      </div>
                    </div>

                    {/* The big number: a bar over the photo on phones, an award seal on larger screens */}
                    <div className="relative order-first -mt-16 flex items-center gap-4 overflow-hidden rounded-2xl bg-(--accent) px-5 py-3 text-white shadow-[var(--shadow-lift)] ring-4 ring-white/80 sm:hidden">
                      <span className="absolute -right-10 -top-10 size-32 rounded-full bg-white/10" aria-hidden />
                      <p className="relative w-20 text-xs font-bold uppercase leading-snug tracking-wider">{s.big.top}</p>
                      <p className="relative whitespace-nowrap text-5xl font-black leading-none tracking-tight text-gold">
                        {s.big.value}
                        {s.big.suffix && <span className="align-super text-[0.5em]">{s.big.suffix}</span>}
                      </p>
                      <p className="relative text-sm font-semibold leading-snug">{s.big.bottom}</p>
                    </div>
                    <AwardMedal {...s.big} accent={s.accent} className={`max-sm:hidden xl:mr-3 ${current ? "medal-in" : ""}`} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Controls */}
        <div className="pointer-events-none absolute inset-x-0 bottom-3">
          <div className="container-x">
            <div className="pointer-events-auto flex w-fit items-center gap-2">
              <button type="button" onClick={loop.prev} className={arrow} aria-label="Previous slide"><ChevronLeft className="size-5" aria-hidden /></button>
              <button type="button" onClick={loop.next} className={arrow} aria-label="Next slide"><ChevronRight className="size-5" aria-hidden /></button>
              <div className="flex min-w-0 items-center max-[359px]:hidden">
                {slides.map((s, i) => {
                  const on = i === loop.active;
                  return (
                    <button key={s.title} type="button" onClick={() => loop.goTo(i)} aria-label={`Show slide ${i + 1}: ${s.title}`} aria-current={on ? "true" : undefined} className="grid h-11 min-w-6 place-items-center px-1">
                      <span className={`relative block h-2 overflow-hidden rounded-full transition-all duration-300 ${on ? "w-9 bg-navy/25" : "w-3 bg-navy/35 hover:bg-navy/60"}`}>
                        {on && (
                          <span
                            key={`${loop.active}-${autoplay}`}
                            className={`absolute inset-0 rounded-full bg-navy ${autoplay ? "animate-slide-progress" : ""}`}
                            style={autoplay ? { animationDuration: `${INTERVAL}ms` } : undefined}
                          />
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
              <button type="button" onClick={() => setPaused((p) => !p)} className="grid size-11 place-items-center rounded-full text-navy hover:bg-white" aria-label={paused ? "Play slideshow" : "Pause slideshow"}>
                {paused ? <Play className="size-4" aria-hidden /> : <Pause className="size-4" aria-hidden />}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Enquiry form stays in place while the slides change (desktop) */}
      <div className="pointer-events-none absolute inset-0 hidden items-center xl:flex">
        <div className="container-x flex justify-end xl:pr-20 2xl:pr-8">
          <div className="pointer-events-auto w-[340px]" onFocus={() => setHold(true)} onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setHold(false)}>
            {form}
          </div>
        </div>
      </div>
    </div>
  );
}
