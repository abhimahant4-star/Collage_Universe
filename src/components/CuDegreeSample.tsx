import Image from "next/image";
import { ArrowRight, BadgeCheck } from "lucide-react";
import Aurora from "@/components/Aurora";
import { SectionHeading } from "@/components/ui";

/**
 * "UGC-entitled degree" band for CU Online. The image is the sample degree
 * CU Online publishes on onlinecu.in (watermarked SAMPLE), saved in
 * public/certificates.
 */
const POINTS = [
  "UGC-entitled",
  "Universally accepted in India and abroad",
  "Degrees from a globally ranked university",
  "Equivalent to CU's on-campus programme degrees",
];

export default function CuDegreeSample({ applyHref = "#enquiry" }: { applyHref?: string }) {
  return (
    <section id="degree" aria-label="Sample CU degree" className="section relative isolate scroll-mt-36 overflow-hidden bg-tint">
      <Aurora />
      <div className="container-x grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div data-reveal="left">
          <SectionHeading align="left" eyebrow="Your degree" title="Get a UGC-entitled, globally recognised degree" />
          <p className="mt-6 text-lg font-semibold text-navy">Online degrees from Chandigarh University are:</p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {POINTS.map((t) => (
              <li key={t} className="flex items-start gap-2.5 font-medium text-ink"><BadgeCheck className="mt-0.5 size-5 shrink-0 text-success" aria-hidden /> {t}</li>
            ))}
          </ul>
          <a href={applyHref} className="btn-gold mt-8 px-6 text-base">Apply Today <ArrowRight className="size-5" aria-hidden /></a>
        </div>
        <figure data-reveal="right" className="relative mx-auto w-full max-w-2xl">
          <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-royal/15 blur-2xl" aria-hidden />
          <div className="card overflow-hidden p-3 shadow-2xl">
            <Image
              src="/certificates/cu-sample-degree.webp"
              alt="Sample Chandigarh University online degree certificate (Bachelor of Business Administration), marked SAMPLE"
              width={731}
              height={517}
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="h-auto w-full rounded-xl"
            />
          </div>
          <figcaption className="mt-4 text-center text-sm text-muted">Sample degree, as published by CU Online</figcaption>
        </figure>
      </div>
    </section>
  );
}
