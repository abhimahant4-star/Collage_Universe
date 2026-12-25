"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react";
import { useLoopSlider } from "@/components/useLoopSlider";

export type AdmissionBanner = {
  slug: string;
  name: string;
  logo?: string;
  logoTag?: string;
  brandColor: string;
  /** Campus photos; the banner background cycles through them. */
  images: string[];
  title: string;
  points: string[];
  /** Short course names for the chips, e.g. "MBA". */
  courses: string[];
  /** Headline figure shown large, e.g. the starting fee. */
  big: { top: string; value: string; bottom: string };
  href: string;
};

/** Auto-sliding "Admissions open" banners, one per partner university. */
export default function AdmissionBanners({ banners }: { banners: AdmissionBanner[] }) {
  const s = useLoopSlider(banners.length, { interval: 6000, autoplayAlways: true });
  // Campus photo shown inside each banner; changes every 2 s.
  const [frame, setFrame] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setFrame((f) => f + 1), 2000);
    return () => clearInterval(t);
  }, []);
  // Once the banners are close to the screen, fetch the next banner's photos before it slides in.
  const root = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && setNear(true), { rootMargin: "600px" });
    io.observe(root.current!);
    return () => io.disconnect();
  }, []);
  const slides = [...banners, banners[0]]; // clone of first for the seamless loop

  return (
    <div
      ref={root}
      className="relative overflow-hidden rounded-3xl shadow-[var(--shadow-lift)]"
      aria-roledescription="carousel"
      aria-label="Admission banners"
    >
      <div className="flex" style={s.trackStyle} onTransitionEnd={s.onTransitionEnd}>
        {slides.map((b, i) => (
          <article
            key={`${b.slug}-${i}`}
            aria-roledescription="slide"
            aria-label={`${(i % banners.length) + 1} of ${banners.length}`}
            aria-hidden={i % banners.length !== s.active}
            className="relative isolate flex w-full shrink-0 flex-col overflow-hidden bg-navy"
          >
            {/* Campus photos: strip on top on phones, right side on larger screens */}
            <div className="relative h-44 w-full shrink-0 overflow-hidden sm:absolute sm:inset-y-0 sm:right-0 sm:h-full sm:w-[58%]" aria-hidden>
              {b.images.map((src, k) => (
                <Image
                  key={src}
                  src={src}
                  alt=""
                  fill
                  loading={near && (i === s.pos || i === s.pos + 1) ? "eager" : "lazy"}
                  sizes="(min-width: 1280px) 720px, (min-width: 640px) 58vw, 100vw"
                  className={`object-cover transition-opacity duration-1000 ${k === frame % b.images.length ? "opacity-100" : "opacity-0"}`}
                />
              ))}
              <div className="absolute inset-0 bg-linear-to-t from-black/45 to-transparent to-45% max-sm:hidden" />
            </div>
            {/* Brand panel with a curved gold edge */}
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-y-0 left-0 hidden h-full w-[72%] sm:block lg:w-[64%]" aria-hidden>
              <path d="M0 0H86C76 30 104 64 94 100H0Z" fill="white" />
              <path d="M0 0H85C75 30 103 64 93 100H0Z" fill="#f4b942" />
              <path d="M0 0H83C73 30 101 64 91 100H0Z" fill={b.brandColor} />
            </svg>
            <div className="absolute inset-y-0 left-0 hidden w-1/2 opacity-15 [background:radial-gradient(white_1.3px,transparent_1.5px)_0_0/18px_18px] [mask-image:linear-gradient(115deg,black,transparent_70%)] sm:block" aria-hidden />

            <div
              className={`relative flex flex-1 flex-col gap-4 sm:justify-center px-5 pb-20 text-white max-sm:bg-(--brand) sm:min-h-[400px] sm:w-[60%] sm:py-9 sm:pl-10 sm:pr-4 lg:w-[50%] lg:pl-12 ${i === s.pos ? "slide-in" : ""}`}
              style={{ "--brand": b.brandColor } as React.CSSProperties}
            >
              {/* Fee, phones and tablets */}
              <p className="relative -mt-9 flex w-fit items-center gap-3 rounded-2xl bg-gold px-4 py-2.5 text-navy shadow-lg ring-4 ring-white/90 sm:mt-0 sm:ring-0 lg:hidden">
                <span className="max-w-16 text-xs font-bold uppercase leading-tight">{b.big.top}</span>
                <span className="text-3xl font-black leading-none tracking-tight">{b.big.value}</span>
                <span className="max-w-20 text-xs font-semibold leading-tight">{b.big.bottom}</span>
              </p>
              <div className="flex flex-wrap items-center gap-3">
                {b.logo && (
                  <span className="inline-flex h-12 items-center rounded-xl bg-white px-3 shadow">
                    {/* eslint-disable-next-line @next/next/no-img-element -- official university logo */}
                    <img src={b.logo} alt={`${b.name} logo`} className={`w-auto max-w-[150px] object-contain ${b.logoTag ? "h-[84%]" : "h-[70%]"}`} loading="lazy" decoding="async" />
                    {b.logoTag && <span className="ml-2 border-l-2 border-line pl-2 text-xs font-bold text-navy">{b.logoTag}</span>}
                  </span>
                )}
                <span className="inline-flex items-center gap-2 rounded-full bg-gold px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-navy">
                  <span className="size-2 animate-pulse rounded-full bg-navy" aria-hidden /> Admissions open
                </span>
              </div>
              <h3 className="text-balance font-display text-3xl font-bold leading-[1.1] text-white lg:text-[2.6rem]">{b.title}</h3>
              <ul className="flex flex-wrap gap-1.5" aria-label="Courses">
                {b.courses.map((c) => (
                  <li key={c} className="rounded-md bg-white/15 px-2.5 py-1 text-sm font-bold text-white ring-1 ring-white/35">{c}</li>
                ))}
              </ul>
              <ul className="grid gap-x-4 gap-y-2 min-[420px]:grid-cols-2">
                {b.points.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-sm font-medium text-white"><CheckCircle2 className="mt-px size-5 shrink-0 text-gold" aria-hidden /> {p}</li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3">
                <Link href={b.href} tabIndex={i % banners.length === s.active ? 0 : -1} className="btn-gold px-6 shadow-lg">Apply Now <ArrowRight className="size-4" aria-hidden /></Link>
                <a href="#enquiry" tabIndex={i % banners.length === s.active ? 0 : -1} className="btn border-2 border-white/70 px-5 text-white hover:bg-white hover:text-navy">Free Counselling</a>
              </div>
            </div>

            {/* Fee as a hanging price tag (desktop) */}
            <div className="price-tag absolute left-[59%] top-0 hidden w-60 flex-col items-center lg:flex">
              <span className="h-14 w-0.5 bg-linear-to-b from-gold-600 to-gold" aria-hidden />
              <div className="relative w-full rounded-3xl bg-white p-1.5 text-center shadow-[0_22px_40px_-12px_rgb(0_0_0/0.55)]">
                <span className="absolute left-1/2 top-3.5 size-4 -translate-x-1/2 rounded-full bg-navy ring-4 ring-gold" aria-hidden />
                <div className="overflow-hidden rounded-[1.15rem] border-2 border-dashed" style={{ borderColor: b.brandColor }}>
                  <p className="pt-9 text-sm font-bold uppercase tracking-wider text-navy">{b.big.top}</p>
                  <p className="mt-1 whitespace-nowrap text-[3.2rem] font-black leading-none tracking-tighter" style={{ color: b.brandColor }}>{b.big.value}</p>
                  <p className="mt-3 bg-gold py-2.5 text-sm font-extrabold uppercase tracking-wide text-navy">{b.big.bottom}</p>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="absolute inset-x-5 bottom-4 flex items-center justify-between gap-4 sm:left-auto sm:right-5 sm:justify-end lg:right-14">
        <div className="flex rounded-full sm:bg-black/35 sm:px-2">
          {banners.map((b, i) => (
            <button key={b.slug} type="button" onClick={() => s.goTo(i)} aria-label={`Show ${b.name} banner`} aria-current={i === s.active} className="grid h-11 min-w-6 place-items-center px-1">
              <span className={`block h-2 rounded-full transition-all ${i === s.active ? "w-7 bg-gold" : "w-2 bg-white/80"}`} />
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={s.prev} aria-label="Previous banner" className="grid size-11 place-items-center rounded-full bg-white text-navy shadow-lg transition-colors hover:bg-gold"><ChevronLeft className="size-5" aria-hidden /></button>
          <button type="button" onClick={s.next} aria-label="Next banner" className="grid size-11 place-items-center rounded-full bg-white text-navy shadow-lg transition-colors hover:bg-gold"><ChevronRight className="size-5" aria-hidden /></button>
        </div>
      </div>
    </div>
  );
}
