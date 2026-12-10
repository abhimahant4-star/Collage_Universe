"use client";

import { useEffect, useState } from "react";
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
  const slides = [...banners, banners[0]]; // clone of first for the seamless loop

  return (
    <div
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
            className="relative isolate w-full shrink-0 overflow-hidden"
          >
            {b.images.map((src, k) => (
              <Image
                key={src}
                src={src}
                alt=""
                fill
                sizes="(min-width: 1280px) 1200px, 100vw"
                className={`-z-20 object-cover transition-opacity duration-1000 ${k === frame % b.images.length ? "opacity-100" : "opacity-0"}`}
              />
            ))}
            <div className="absolute inset-0 -z-10" style={{ background: `linear-gradient(100deg, ${b.brandColor} 0%, ${b.brandColor}ee 38%, ${b.brandColor}99 62%, transparent 100%)` }} aria-hidden />
            <div className="grid min-h-[300px] gap-6 p-7 pb-20 text-white sm:p-10 sm:pb-20 lg:min-h-[340px] lg:max-w-[62%] lg:p-12">
              <div className="flex flex-wrap items-center gap-3">
                {b.logo && (
                  <span className="inline-flex h-11 items-center rounded-xl bg-white px-3 shadow">
                    {/* eslint-disable-next-line @next/next/no-img-element -- official university logo */}
                    <img src={b.logo} alt={`${b.name} logo`} className="h-[70%] w-auto max-w-[150px] object-contain" loading="lazy" decoding="async" />
                    {b.logoTag && <span className="ml-2 border-l-2 border-line pl-2 text-sm font-bold text-navy">{b.logoTag}</span>}
                  </span>
                )}
                <span className="rounded-full bg-gold px-3 py-1 text-xs font-bold uppercase tracking-wider text-navy">Admissions open</span>
              </div>
              <h3 className="font-display text-2xl font-bold leading-tight text-white sm:text-3xl">{b.title}</h3>
              <ul className="grid gap-2 sm:grid-cols-2">
                {b.points.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-sm font-medium text-white/95 sm:text-base"><CheckCircle2 className="mt-0.5 size-5 shrink-0 text-gold" aria-hidden /> {p}</li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3">
                <Link href={b.href} tabIndex={i % banners.length === s.active ? 0 : -1} className="btn-gold px-5">Apply Now <ArrowRight className="size-4" aria-hidden /></Link>
                <a href="#enquiry" tabIndex={i % banners.length === s.active ? 0 : -1} className="btn-ghost-light px-5">Free Counselling</a>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="absolute bottom-4 right-4 flex items-center gap-2">
        <button type="button" onClick={s.prev} aria-label="Previous banner" className="grid size-10 place-items-center rounded-full bg-white/90 text-navy shadow hover:bg-white"><ChevronLeft className="size-5" aria-hidden /></button>
        <button type="button" onClick={s.next} aria-label="Next banner" className="grid size-10 place-items-center rounded-full bg-white/90 text-navy shadow hover:bg-white"><ChevronRight className="size-5" aria-hidden /></button>
      </div>
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2">
        {banners.map((b, i) => (
          <button key={b.slug} type="button" onClick={() => s.goTo(i)} aria-label={`Show ${b.name} banner`} aria-current={i === s.active} className="grid h-8 min-w-8 place-items-center px-1">
            <span className={`block h-2 rounded-full transition-all ${i === s.active ? "w-6 bg-gold" : "w-2 bg-white/60"}`} />
          </button>
        ))}
      </div>
    </div>
  );
}
