"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export const SLIDE_INTERVAL = 4000; // ms between slides
export const SLIDE_SPEED = 800; // ms slide animation

/**
 * How many slides may load their photo: only the first while the page is
 * loading, then always one ahead of the slide on screen.
 */
export function usePhotoReach(pos: number) {
  const [loaded, setLoaded] = useState(false);
  const reach = useRef(0);
  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const go = () => (t = setTimeout(() => setLoaded(true), 800));
    if (document.readyState === "complete") go();
    else window.addEventListener("load", go, { once: true });
    return () => {
      clearTimeout(t);
      window.removeEventListener("load", go);
    };
  }, []);
  reach.current = Math.max(reach.current, pos, loaded ? pos + 1 : 0);
  return reach.current;
}

/**
 * Infinite right-to-left slider state. Renders slides 0..n-1 plus a clone of
 * slide 0 at position n, so the loop always moves left without rewinding.
 * `pos` drives `translateX(-pos * 100%)`; `active` is the real slide index.
 */
export function useLoopSlider(n: number, { interval = SLIDE_INTERVAL, paused = false, autoplayAlways = false }: { interval?: number; paused?: boolean; /** keep auto-advancing even with prefers-reduced-motion */ autoplayAlways?: boolean } = {}) {
  const [pos, setPos] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [reduced, setReduced] = useState(false);
  const busy = useRef(false);
  const posRef = useRef(0);
  posRef.current = pos;

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const next = useCallback(() => {
    if (n < 2 || busy.current) return;
    busy.current = true;
    setAnimate(true);
    setPos((p) => p + 1);
  }, [n]);

  const prev = useCallback(() => {
    if (n < 2 || busy.current) return;
    busy.current = true;
    if (posRef.current > 0) {
      setAnimate(true);
      setPos(posRef.current - 1);
      return;
    }
    // At the first slide: jump (invisibly) to the clone of slide 0, then slide back one.
    setAnimate(false);
    setPos(n);
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        setAnimate(true);
        setPos(n - 1);
      }),
    );
  }, [n]);

  const goTo = useCallback((i: number) => {
    busy.current = false;
    setAnimate(true);
    setPos(i);
  }, []);

  /** Call from the track's onTransitionEnd. */
  const onTransitionEnd = useCallback(() => {
    busy.current = false;
    if (pos >= n) {
      setAnimate(false);
      setPos(0);
    }
  }, [pos, n]);

  // Safety: release the lock if a transition event is missed.
  useEffect(() => {
    const t = setTimeout(() => (busy.current = false), SLIDE_SPEED + 150);
    return () => clearTimeout(t);
  }, [pos]);

  // Keyed on the visible slide, so the silent clone-to-first reset does not restart the timer.
  const active = n > 0 ? pos % n : 0;
  useEffect(() => {
    if (n < 2 || paused || (reduced && !autoplayAlways)) return;
    const t = setTimeout(next, interval);
    return () => clearTimeout(t);
  }, [active, n, paused, reduced, autoplayAlways, interval, next]);

  return {
    pos,
    active,
    animate: animate && !reduced,
    reduced,
    next,
    prev,
    goTo,
    onTransitionEnd,
    trackStyle: {
      transform: `translate3d(-${pos * 100}%, 0, 0)`,
      transition: animate && !reduced ? `transform ${SLIDE_SPEED}ms cubic-bezier(0.65, 0, 0.35, 1)` : "none",
    } as React.CSSProperties,
  };
}
