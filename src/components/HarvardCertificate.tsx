import Image from "next/image";
import { Award } from "lucide-react";

/**
 * Harvard ManageMentor band for CU Online pages. Module list and the sample
 * certificate (watermarked "Sample Certificate") are taken from CU Online's
 * own programme pages on onlinecu.in; the image is saved in public/certificates.
 */
const MODULES = [
  "Innovation & Creativity",
  "Strategy Planning & Execution",
  "Business Plan Development",
  "Performance Measurement",
  "Diversity, Inclusion, & Belonging",
  "Decision Making",
  "Ethics at Work",
  "Presentation Skills",
  "Team Management",
  "Digital Intelligence",
];

/** CU Online programme pages that list Harvard ManageMentor courses. */
const PROGRAMMES = ["mba", "mca", "bca", "bba"];
export const hasHarvardCertificate = (programme: string) => PROGRAMMES.includes(programme);

export default function HarvardCertificate() {
  return (
    <section id="harvard" aria-label="Harvard ManageMentor modules" className="section relative isolate scroll-mt-36 overflow-hidden bg-navy">
      <div className="absolute inset-0 -z-10 bg-linear-to-br from-navy via-navy to-royal/40" aria-hidden />
      <div className="container-x">
        <div data-reveal>
          <p className="text-sm font-semibold uppercase tracking-wider text-white/60">Global certification</p>
          <h2 className="mt-3 max-w-3xl font-display text-3xl font-bold leading-tight text-gold sm:text-4xl">
            ManageMentor Modules Provided by Harvard Business Publishing Education
          </h2>
          <span className="mt-6 block h-1 w-40 rounded-full bg-white/40" aria-hidden />
        </div>

        <div className="mt-12 grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <ol data-reveal="left" className="grid gap-3.5 text-lg text-white/85">
            {MODULES.map((m, i) => (
              <li key={m} className="flex items-baseline gap-3">
                <span className="w-7 shrink-0 text-right font-semibold text-gold">{i + 1}.</span>
                <span>{m}</span>
              </li>
            ))}
          </ol>

          <figure data-reveal="right" className="relative mx-auto w-full max-w-2xl">
            <div className="absolute -inset-8 -z-10 rounded-full bg-royal/40 blur-3xl" aria-hidden />
            <div className="rounded-2xl border border-white/25 bg-white/5 p-4 backdrop-blur-sm">
              <Image
                src="/certificates/harvard-managementor-ethics-sample.webp"
                alt="Sample Harvard ManageMentor certificate of completion (Ethics at Work), marked Sample Certificate"
                width={989}
                height={618}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="h-auto w-full"
              />
            </div>
            <figcaption className="mt-6 flex items-center justify-center gap-3 text-center">
              <Award className="size-7 shrink-0 text-gold" aria-hidden />
              <span>
                <span className="block font-semibold uppercase tracking-wide text-white">Get an assured certificate</span>
                <span className="block text-sm text-white/70">After completing any of the modules</span>
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
