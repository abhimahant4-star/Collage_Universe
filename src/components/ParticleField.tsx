"use client";

import { useEffect, useId, useMemo, useState } from "react";
import Particles, { ParticlesProvider } from "@tsparticles/react";
import type { Engine, ISourceOptions } from "@tsparticles/engine";
import { loadSlim } from "@tsparticles/slim";

/** Engine setup — must be a stable, module-level function. */
async function init(engine: Engine) {
  await loadSlim(engine);
}

/**
 * Animated "network" background (tsParticles) for section backgrounds.
 * Absolutely positioned: place inside a `relative isolate` section.
 */
export default function ParticleField({ variant = "light" }: { variant?: "light" | "dark" }) {
  const id = useId().replace(/[^a-zA-Z0-9-]/g, "");
  const [reduced, setReduced] = useState(false);
  useEffect(() => setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);

  const options = useMemo<ISourceOptions>(() => {
    const light = variant === "light";
    return {
      fullScreen: { enable: false },
      background: { color: { value: "transparent" } },
      fpsLimit: 60,
      detectRetina: true,
      pauseOnBlur: true,
      pauseOnOutsideViewport: true,
      particles: {
        number: { value: light ? 85 : 70, density: { enable: true } },
        // tsParticles v4: particle colour lives under paint.fill
        paint: { fill: { enable: true, color: { value: light ? ["#142B4A", "#1D4ED8", "#2563EB", "#E0A12E"] : ["#FFFFFF", "#F4B942", "#93C5FD"] } } },
        links: { enable: true, distance: 150, color: light ? "#1D4ED8" : "#FFFFFF", opacity: light ? 0.42 : 0.22, width: light ? 1.3 : 1.1 },
        move: { enable: !reduced, speed: 0.6, outModes: { default: "bounce" } },
        opacity: { value: { min: light ? 0.55 : 0.4, max: light ? 0.95 : 0.75 } },
        size: { value: { min: 2, max: light ? 4.5 : 4 } },
      },
      interactivity: {
        events: { onHover: { enable: !reduced, mode: "grab" } },
        modes: { grab: { distance: 180, links: { opacity: light ? 0.6 : 0.4 } } },
      },
      responsive: [{ maxWidth: 640, options: { particles: { number: { value: 36 } } } }],
    };
  }, [variant, reduced]);

  return (
    <div aria-hidden className="pointer-events-auto absolute inset-0 -z-10">
      <ParticlesProvider init={init}>
        <Particles id={`pf-${id}`} options={options} className="size-full" style={{ position: "absolute", inset: 0 }} />
      </ParticlesProvider>
    </div>
  );
}
