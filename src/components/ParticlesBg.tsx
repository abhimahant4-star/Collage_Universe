"use client";

import dynamic from "next/dynamic";

/** Lazy-loaded particle background (keeps tsParticles out of the initial bundle). */
const ParticlesBg = dynamic(() => import("./ParticleField"), { ssr: false });

export default ParticlesBg;
