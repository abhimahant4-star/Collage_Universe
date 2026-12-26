import Image from "next/image";
import { ArrowRight, CheckCircle2, FileCheck2, ShieldCheck } from "lucide-react";
import { imageUrl } from "@/data/colleges";

/**
 * "Access your degree on DigiLocker" band with a phone mockup.
 * Pass `university` on university pages to personalise the copy.
 */
export default function DigiLockerBand({ university, bg = "1790339616267-3e7bd8aab5eb" }: { university?: string; bg?: string }) {
  const docs = [
    { t: "Degree certificate", d: university ?? "Online degree" },
    { t: "Semester marksheets", d: "All semesters" },
    { t: "Provisional certificate", d: "After final exams" },
  ];

  return (
    <section aria-label="DigiLocker" className="section relative isolate overflow-hidden bg-navy">
      <Image src={imageUrl(bg)} alt="" fill sizes="50vw" className="-z-20 object-cover opacity-20" />
      <div className="absolute inset-0 -z-10 bg-linear-to-br from-navy via-navy/95 to-royal/60" aria-hidden />
      <div className="container-x grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        {/* Phone mockup */}
        <div data-reveal="left" className="relative mx-auto w-full max-w-xs">
          <div className="absolute -inset-10 -z-10 rounded-full bg-royal/40 blur-3xl" aria-hidden />
          <div className="animate-float rounded-[2.5rem] border-[10px] border-slate-900 bg-white shadow-2xl">
            <div className="mx-auto mt-2 h-1.5 w-16 rounded-full bg-slate-200" aria-hidden />
            <div className="p-5">
              {/* eslint-disable-next-line @next/next/no-img-element -- DigiLocker logo */}
              <img loading="lazy" src="/logos/digilocker.svg" alt="DigiLocker logo" className="mx-auto h-12 w-auto" />
              <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-muted">Issued documents</p>
              <ul className="mt-2 grid gap-2">
                {docs.map((d) => (
                  <li key={d.t} className="flex items-center gap-2.5 rounded-xl border border-line bg-surface p-2.5">
                    <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-royal-50 text-royal"><FileCheck2 className="size-4.5" aria-hidden /></span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-xs font-semibold text-navy">{d.t}</span>
                      <span className="block truncate text-xs text-muted">{d.d}</span>
                    </span>
                    <CheckCircle2 className="size-4 shrink-0 text-success" aria-hidden />
                  </li>
                ))}
              </ul>
              <p className="mt-4 flex items-center justify-center gap-1.5 rounded-lg bg-green-50 py-2 text-xs font-semibold text-green-800">
                <ShieldCheck className="size-3.5" aria-hidden /> Verified · Government of India
              </p>
            </div>
          </div>
        </div>

        {/* Copy */}
        <div data-reveal="right">
          <p className="eyebrow text-gold"><span className="h-px w-6 bg-gold" aria-hidden /> Digital degree</p>
          <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-5xl">
            Access your online degree on <span className="text-gold">DigiLocker</span>
          </h2>
          <p className="mt-5 text-lg text-slate-300">
            {university ? `${university} issues` : "Our partner universities issue"} marksheets and degree certificates digitally through the
            National Academic Depository (NAD) — so you can view, download and share them from DigiLocker, the Government of India document wallet.
          </p>
          <ul className="mt-7 grid gap-3 sm:grid-cols-2">
            {["Verified, tamper-proof documents", "Share instantly with employers", "Accepted for government verification", "Available anytime on your phone"].map((t) => (
              <li key={t} className="flex items-center gap-2.5 text-white"><CheckCircle2 className="size-5 shrink-0 text-gold" aria-hidden /> {t}</li>
            ))}
          </ul>
          <a href="#enquiry" className="btn-gold mt-8 px-6 text-base">Apply Now <ArrowRight className="size-5" aria-hidden /></a>
          <p className="mt-4 text-xs text-slate-400">Documents appear on DigiLocker once the university uploads them to NAD.</p>
        </div>
      </div>
    </section>
  );
}
