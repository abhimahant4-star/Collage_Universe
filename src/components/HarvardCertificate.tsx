import Image from "next/image";
import { Award, ChartColumn, ClipboardList, Cpu, HeartHandshake, Lightbulb, Presentation, Scale, Split, Target, Users, type LucideIcon } from "lucide-react";

/**
 * Harvard ManageMentor band for CU Online pages. Module list and the sample
 * certificate (watermarked "Sample Certificate") are taken from CU Online's
 * own programme pages on onlinecu.in; the image is saved in public/certificates.
 */
const MODULES: { Icon: LucideIcon; title: string }[] = [
  { Icon: Lightbulb, title: "Innovation & Creativity" },
  { Icon: Target, title: "Strategy Planning & Execution" },
  { Icon: ClipboardList, title: "Business Plan Development" },
  { Icon: ChartColumn, title: "Performance Measurement" },
  { Icon: HeartHandshake, title: "Diversity, Inclusion, & Belonging" },
  { Icon: Split, title: "Decision Making" },
  { Icon: Scale, title: "Ethics at Work" },
  { Icon: Presentation, title: "Presentation Skills" },
  { Icon: Users, title: "Team Management" },
  { Icon: Cpu, title: "Digital Intelligence" },
];

/** CU Online programme pages that list Harvard ManageMentor courses. */
const PROGRAMMES = ["mba", "mca", "bca", "bba"];
export const hasHarvardCertificate = (programme: string) => PROGRAMMES.includes(programme);

export default function HarvardCertificate() {
  return (
    <section id="harvard" aria-label="Harvard ManageMentor modules" className="section relative isolate scroll-mt-36 overflow-hidden bg-linear-to-br from-navy-900 via-navy to-[#234a86]">
      <svg viewBox="0 0 400 400" className="absolute -right-48 -top-48 -z-10 size-[40rem] text-white/[0.05]" fill="none" stroke="currentColor" strokeWidth="26" aria-hidden>
        <circle cx="200" cy="200" r="60" /><circle cx="200" cy="200" r="120" /><circle cx="200" cy="200" r="180" />
      </svg>
      <div className="container-x grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <div data-reveal="left">
          <p className="eyebrow text-gold"><span className="h-px w-6 bg-gold" aria-hidden /> Global certification</p>
          <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
            ManageMentor Modules Provided by <span className="text-gold">Harvard Business Publishing Education</span>
          </h2>
          <ul className="mt-7 grid grid-cols-2 gap-2.5 sm:gap-3">
            {MODULES.map(({ Icon, title }) => (
              <li key={title} className="group flex flex-col gap-2.5 rounded-xl border border-white/15 bg-white/[0.07] p-3 text-sm font-semibold leading-snug text-white transition-colors hover:border-gold hover:bg-white/[0.12] sm:flex-row sm:items-center sm:gap-3 sm:text-[15px]">
                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-gold/15 text-gold transition-colors group-hover:bg-gold group-hover:text-navy sm:size-10"><Icon className="size-5" aria-hidden /></span>
                {title}
              </li>
            ))}
          </ul>
        </div>

        <figure data-reveal="right" className="mx-auto w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl">
          <div className="bg-[radial-gradient(circle_at_50%_40%,#ffffff,#dfe8f8)] px-4 py-7 sm:px-7 sm:py-10">
            <Image
              src="/certificates/harvard-managementor-ethics-sample.webp"
              alt="Sample Harvard ManageMentor certificate of completion (Ethics at Work), marked Sample Certificate"
              width={989}
              height={618}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="h-auto w-full drop-shadow-[0_18px_22px_rgba(12,28,49,0.3)]"
            />
          </div>
          <figcaption className="flex items-center gap-4 bg-linear-to-r from-gold to-[#ffd877] px-5 py-4 text-navy sm:px-7">
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-navy text-gold shadow-md"><Award className="size-6" aria-hidden /></span>
            <span>
              <span className="block text-lg font-extrabold leading-tight sm:text-xl">Get an assured certificate</span>
              <span className="mt-0.5 block text-sm font-medium text-navy/85">After completing any of the modules</span>
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
