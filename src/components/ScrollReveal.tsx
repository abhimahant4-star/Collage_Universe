"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Animates elements marked with `data-reveal` as they scroll into view.
 * Variants: data-reveal="up" (default) | "left" | "right" | "zoom".
 * Stagger with style={{ "--reveal-delay": "120ms" }}.
 *
 * Content is visible without JavaScript: the hidden state only applies after
 * this component adds `reveal-ready` to <html>, and elements already on
 * screen are revealed first so nothing flashes.
 */
export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-visible)"));

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    // The first report covers every element, so the ones on screen are marked before the rest are hidden.
    // (Measuring them here instead would lay out the whole page and slow down the first view.)
    let first = true;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const r = e.boundingClientRect;
          if (e.isIntersecting || (first && r.top < window.innerHeight * 0.92 && r.bottom > 0)) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }
        first = false;
        root.classList.add("reveal-ready");
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  // Lay out the sections skipped by globals.css (content-visibility) one by one when the
  // page is idle, or all at once when a "#section" link needs their exact position.
  useEffect(() => {
    const waiting = Array.from(document.querySelectorAll<HTMLElement>("#main > :nth-child(n + 4):not(nav)"));
    const show = (el?: HTMLElement) => el?.style.setProperty("content-visibility", "visible");
    const showAll = () => waiting.splice(0).forEach(show);
    const idle = window.requestIdleCallback ?? ((fn: () => void) => window.setTimeout(fn, 120));
    let stop = false;
    const next = () => {
      if (stop || !waiting.length) return;
      show(waiting.shift());
      idle(next);
    };
    const onClick = (e: MouseEvent) => {
      if ((e.target as Element).closest?.('a[href*="#"]')) showAll();
    };
    document.addEventListener("click", onClick, true);
    if (location.hash) {
      showAll();
      document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
    }
    const timer = window.setTimeout(() => idle(next), 1500);
    return () => {
      stop = true;
      clearTimeout(timer);
      document.removeEventListener("click", onClick, true);
    };
  }, [pathname]);

  return null;
}
