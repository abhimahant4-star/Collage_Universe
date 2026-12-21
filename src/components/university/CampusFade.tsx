"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";
import { usePhotoReach } from "../useLoopSlider";

export type CampusPhoto = { src: string; alt: string; position?: string; /** Zoom in from the bottom right to hide a watermark in the top-left corner. */ cropCorner?: boolean };

/** Campus photos that fade into each other. Dots and a pause button; stands still for reduced-motion users. */
export default function CampusFade({ photos }: { photos: CampusPhoto[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reach = usePhotoReach(active);

  useEffect(() => {
    if (paused || photos.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % photos.length), 5000);
    return () => clearTimeout(t);
  }, [active, paused, photos.length]);

  return (
    <>
      {photos.map((p, i) => i <= reach && (
        <Image
          key={p.src}
          src={p.src}
          alt={i === active ? p.alt : ""}
          fill
          priority={i === 0}
          loading={i === 0 ? undefined : "eager"}
          sizes="(min-width: 1024px) 62vw, 100vw"
          style={{ objectPosition: p.position }}
          className={`object-cover transition-opacity duration-1000 ${p.cropCorner ? "origin-bottom-right scale-[1.22]" : ""} ${i === active ? "opacity-100" : "opacity-0"}`}
        />
      ))}
      {photos.length > 1 && (
        <div className="absolute right-3 top-3 z-10 flex items-center rounded-full bg-navy/60 px-2 backdrop-blur-sm lg:right-5 lg:top-5">
          {photos.map((p, i) => (
            <button key={p.src} type="button" onClick={() => setActive(i)} aria-label={`Show campus photo ${i + 1}`} aria-current={i === active ? "true" : undefined} className="grid h-9 min-w-6 place-items-center">
              <span className={`block h-2 rounded-full transition-all ${i === active ? "w-6 bg-gold" : "w-2 bg-white/75"}`} />
            </button>
          ))}
          <button type="button" onClick={() => setPaused((v) => !v)} aria-label={paused ? "Play campus photos" : "Pause campus photos"} className="grid size-9 place-items-center text-white">
            {paused ? <Play className="size-3.5" aria-hidden /> : <Pause className="size-3.5" aria-hidden />}
          </button>
        </div>
      )}
    </>
  );
}
