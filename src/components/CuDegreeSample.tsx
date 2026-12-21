import Image from "next/image";
import { ArrowRight, BadgeCheck, Building2, Globe, Maximize2, Trophy, type LucideIcon } from "lucide-react";
import Aurora from "@/components/Aurora";
import { SectionHeading } from "@/components/ui";

/**
 * "UGC-entitled degree" band for CU Online. The image is the sample degree
 * CU Online publishes on onlinecu.in (watermarked SAMPLE), saved in
 * public/certificates.
 */
const POINTS: { Icon: LucideIcon; text: string }[] = [
  { Icon: BadgeCheck, text: "UGC-entitled" },
  { Icon: Globe, text: "Universally accepted in India and abroad" },
  { Icon: Trophy, text: "Degrees from a globally ranked university" },
  { Icon: Building2, text: "Equivalent to CU's on-campus programme degrees" },
];

export default function CuDegreeSample({ applyHref = "#enquiry" }: { applyHref?: string }) {
  return (
    <section id="degree" aria-label="Sample CU degree" className="section relative isolate scroll-mt-36 overflow-hidden bg-tint">
      <Aurora />
      <div className="container-x grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div data-reveal="left">
          <SectionHeading align="left" eyebrow="Your degree" title={"Get a UGC-\u2060entitled, globally recognised degree"} />
          <p className="mt-6 text-lg font-semibold text-navy">Online degrees from Chandigarh University are:</p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {POINTS.map(({ Icon, text }) => (
              <li key={text} className="flex items-center gap-3.5 rounded-2xl border border-line border-b-[3px] border-b-gold bg-white p-3.5 font-semibold leading-snug text-navy shadow-[var(--shadow-card)] sm:p-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-navy text-gold"><Icon className="size-5" aria-hidden /></span>
                {text}
              </li>
            ))}
          </ul>
          <a href={applyHref} className="btn-gold mt-8 px-6 text-base">Apply Today <ArrowRight className="size-5" aria-hidden /></a>
        </div>
        <figure data-reveal="right" className="mx-auto w-full max-w-2xl">
          {/* Navy and gold picture frame */}
          <div className="rounded-2xl bg-linear-to-br from-[#234a86] via-navy to-navy-900 p-3 shadow-2xl sm:p-5">
            <div className="rounded-lg bg-linear-to-br from-[#ffe39a] via-gold to-[#c98f1f] p-1 sm:p-1.5">
              <div className="bg-white p-1.5 sm:p-3">
                <Image
                  src="/certificates/cu-sample-degree.webp"
                  alt="Sample Chandigarh University online degree certificate (Bachelor of Business Administration), marked SAMPLE"
                  width={731}
                  height={517}
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="h-auto w-full"
                />
              </div>
            </div>
          </div>
          <figcaption className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-center text-sm text-muted">
            Sample degree, as published by CU Online
            <a href="/certificates/cu-sample-degree.webp" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-royal hover:underline">
              <Maximize2 className="size-4" aria-hidden /> View larger
            </a>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
