import Image from "next/image";
import { ArrowUpRight, BadgeCheck, FileText } from "lucide-react";

/**
 * UGC public notice (F. No. 3-5/2022 (DEB-III), 2 Sep 2022) confirming that
 * online and ODL degrees are equivalent to conventional degrees.
 * Scan and PDF: public/docs/ugc-equivalence-notice.*
 * Source: https://deb.ugc.ac.in/Uploads/Notices_Upload/UGC_20220906102157_1.pdf
 */
export default function DegreeEquivalence() {
  return (
    <section id="degree-equivalence" aria-label="Online degree equivalence" className="section relative isolate scroll-mt-28 overflow-hidden bg-navy">
      <div className="bg-dots-dark absolute inset-0 -z-10 opacity-60" aria-hidden />
      <div className="absolute -right-40 top-1/2 -z-10 size-[36rem] -translate-y-1/2 rounded-full bg-gold/10 blur-3xl" aria-hidden />
      <div className="container-x grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        {/* Copy */}
        <div data-reveal="left">
          <p className="eyebrow text-gold"><span className="h-px w-6 bg-gold" aria-hidden /> UGC public notice</p>
          <h2 className="mt-4 font-display font-bold uppercase leading-[0.95] tracking-tight">
            <span className="block text-4xl text-gold sm:text-5xl lg:text-6xl">Online degree</span>
            <span className="block text-4xl text-white sm:text-5xl lg:text-6xl">equivalence</span>
          </h2>
          <span className="mt-6 block h-1 w-28 rounded-full bg-gold" aria-hidden />
          <p className="mt-6 max-w-xl text-lg text-slate-300">
            A degree obtained through online mode is <strong className="text-white">equivalent to the degree offered through conventional mode</strong>, as per
            Regulation 22 of the UGC (Open and Distance Learning Programmes and Online Programmes) Regulations, 2020.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4" aria-label="Online degree equals regular degree">
            <span className="rounded-2xl border-2 border-gold/70 px-5 py-3 font-display text-xl font-bold uppercase tracking-wide text-gold sm:text-2xl">Online degree</span>
            <span className="font-display text-4xl font-bold text-white" aria-hidden>=</span>
            <span className="rounded-2xl bg-gold px-5 py-3 font-display text-xl font-bold uppercase tracking-wide text-navy sm:text-2xl">Regular degree</span>
          </div>

          <ul className="mt-8 grid gap-3 text-white sm:grid-cols-2">
            {["UG & PG degrees and PG diplomas", "Issued by UGC, Ministry of Education", "Valid for government jobs", "Valid for higher studies & PhD"].map((t) => (
              <li key={t} className="flex items-center gap-2.5"><BadgeCheck className="size-5 shrink-0 text-gold" aria-hidden /> {t}</li>
            ))}
          </ul>

          <a href="/docs/ugc-equivalence-notice.pdf" target="_blank" rel="noopener noreferrer" className="btn-gold mt-9 px-6 text-base">
            <FileText className="size-5" aria-hidden /> View UGC notice (PDF)
          </a>
          <p className="mt-3 text-xs text-slate-400">
            F. No. 3-5/2022 (DEB-III), dated 2 September 2022 — official copy also on the{" "}
            <a href="https://deb.ugc.ac.in/Uploads/Notices_Upload/UGC_20220906102157_1.pdf" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-gold">UGC-DEB website</a>.
          </p>
        </div>

        {/* Notice */}
        <div data-reveal="right" className="relative">
          <div className="rounded-3xl bg-linear-to-br from-gold to-amber-600 p-5 shadow-2xl sm:p-8">
            <p className="text-center font-display text-lg font-bold uppercase tracking-wider text-navy sm:text-2xl">University Grants Commission</p>
            <p className="mx-auto mt-2 flex max-w-xs items-center gap-3 text-navy">
              <span className="h-px flex-1 bg-navy/50" aria-hidden />
              <span className="rounded bg-navy px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-white sm:text-sm">Public notice</span>
              <span className="h-px flex-1 bg-navy/50" aria-hidden />
            </p>
            <a
              href="/docs/ugc-equivalence-notice.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative mt-5 block overflow-hidden rounded-xl border-4 border-white/70 bg-white shadow-lg"
              aria-label="Open the UGC public notice on degree equivalence (PDF)"
            >
              <Image
                src="/docs/ugc-equivalence-notice.webp"
                alt="UGC public notice dated 2 September 2022: equivalence of degree obtained through ODL and online mode with degree obtained through conventional mode"
                width={1100}
                height={1543}
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <span className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-1.5 bg-navy/85 py-2.5 text-sm font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                Open full notice <ArrowUpRight className="size-4" aria-hidden />
              </span>
            </a>
          </div>
          <div className="animate-float absolute -left-3 -top-4 hidden items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-navy shadow-lg sm:flex">
            <BadgeCheck className="size-4 text-success" aria-hidden /> Official UGC document
          </div>
        </div>
      </div>
    </section>
  );
}
