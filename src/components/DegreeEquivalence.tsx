import Image from "next/image";
import { ArrowUpRight, BadgeCheck, Equal, FileText, MonitorPlay, University } from "lucide-react";

const PDF = "/docs/ugc-equivalence-notice.pdf";

/**
 * UGC public notice (F. No. 3-5/2022 (DEB-III), 2 Sep 2022) confirming that
 * online and ODL degrees are equivalent to conventional degrees.
 * Scan and PDF: public/docs/ugc-equivalence-notice.*
 * Source: https://deb.ugc.ac.in/Uploads/Notices_Upload/UGC_20220906102157_1.pdf
 */
export default function DegreeEquivalence() {
  return (
    <section id="degree-equivalence" aria-labelledby="equivalence-h" className="relative isolate scroll-mt-28 overflow-hidden bg-linear-to-br from-navy-900 via-navy to-navy-700 py-12">
      <div className="bg-dots-dark absolute inset-0 -z-10 opacity-40" aria-hidden />
      <div className="absolute -right-40 top-1/2 -z-10 size-[36rem] -translate-y-1/2 rounded-full bg-gold/15 blur-3xl" aria-hidden />
      <div className="container-x grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        {/* Copy */}
        <div data-reveal="left">
          <p className="eyebrow text-gold"><span className="h-px w-6 bg-gold" aria-hidden /> UGC public notice</p>
          <h2 id="equivalence-h" className="mt-3 font-display text-3xl font-bold leading-tight text-white sm:text-[2.75rem] sm:leading-[1.12]">
            Your online degree is <span className="text-gold">equal to a regular degree</span>
          </h2>

          <div className="mt-6 flex max-w-xl items-center" role="img" aria-label="Online degree equals regular degree">
            <span className="flex min-w-0 flex-1 flex-col items-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-3 py-4 text-center text-white sm:flex-row sm:justify-center sm:gap-3 sm:text-left">
              <MonitorPlay className="size-7 shrink-0 text-gold" aria-hidden />
              <span><span className="block text-base font-bold leading-tight sm:text-lg">Online degree</span><span className="block text-xs text-slate-300">Study from home</span></span>
            </span>
            <span className="z-10 -mx-3 grid size-12 shrink-0 place-items-center rounded-full bg-white text-navy shadow-xl ring-4 ring-navy"><Equal className="size-7" strokeWidth={3} aria-hidden /></span>
            <span className="flex min-w-0 flex-1 flex-col items-center gap-2 rounded-2xl bg-gold px-3 py-4 text-center text-navy sm:flex-row sm:justify-center sm:gap-3 sm:text-left">
              <University className="size-7 shrink-0" aria-hidden />
              <span><span className="block text-base font-bold leading-tight sm:text-lg">Regular degree</span><span className="block text-xs">Study on campus</span></span>
            </span>
          </div>

          <p className="mt-6 max-w-xl text-base text-slate-200">
            A degree obtained through online mode is <strong className="text-white">equivalent to the degree offered through conventional mode</strong>, as per
            Regulation 22 of the UGC (Open and Distance Learning Programmes and Online Programmes) Regulations, 2020.
          </p>
          <ul className="mt-5 grid gap-x-4 gap-y-2.5 text-[15px] font-medium text-white sm:grid-cols-2">
            {["UG & PG degrees and PG diplomas", "Issued by UGC, Ministry of Education", "Valid for government jobs", "Valid for higher studies & PhD"].map((t) => (
              <li key={t} className="flex items-center gap-2.5"><BadgeCheck className="size-5 shrink-0 text-gold" aria-hidden /> {t}</li>
            ))}
          </ul>
          <p className="mt-6 border-t border-white/15 pt-4 text-xs text-slate-300 max-w-xl">
            F. No. 3-5/2022 (DEB-III) · Also on the{" "}
            <a href="https://deb.ugc.ac.in/Uploads/Notices_Upload/UGC_20220906102157_1.pdf" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-gold">UGC-DEB website</a>
          </p>
        </div>

        {/* Notice: letterhead and full wording of the scan; the PDF has the complete page */}
        <div data-reveal="right" className="relative mx-auto w-full max-w-[30rem]">
          <div className="absolute inset-0 rotate-3 rounded-2xl bg-gold" aria-hidden />
          <div className="relative overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between gap-3 border-b-4 border-gold bg-white px-4 py-3 sm:px-5">
              <span className="flex items-center gap-2 text-sm font-bold text-navy"><BadgeCheck className="size-5 shrink-0 text-success" aria-hidden /> Official UGC document</span>
              <span className="whitespace-nowrap rounded-full bg-royal-50 px-3 py-1 text-xs font-semibold text-royal-700">2 Sep 2022</span>
            </div>
            <a href={PDF} target="_blank" rel="noopener noreferrer" className="group block" aria-label="Open the UGC public notice on degree equivalence (PDF)">
              <span className="relative block aspect-[1100/925] overflow-hidden">
                <Image
                  src="/docs/ugc-equivalence-notice.webp"
                  alt="UGC public notice dated 2 September 2022: equivalence of degree obtained through ODL and online mode with degree obtained through conventional mode"
                  width={1100}
                  height={1543}
                  quality={85}
                  sizes="(min-width: 640px) 480px, 92vw"
                  className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </span>
              <span className="flex min-h-12 items-center justify-center gap-2 bg-gold px-4 text-sm font-bold text-navy transition-colors group-hover:bg-gold-600">
                <FileText className="size-5" aria-hidden /> Read the full UGC notice (PDF) <ArrowUpRight className="size-4" aria-hidden />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
