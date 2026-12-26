import { CheckCircle2, FileCheck2, ShieldCheck } from "lucide-react";
import { CollegeLogo } from "./ui";
import type { College } from "@/data/colleges";

/** Compact "Access your online degree on DigiLocker" card with a phone mockup. */
export default function DigiLockerCard({ uni }: { uni?: College }) {
  return (
    <div className="relative isolate overflow-hidden rounded-3xl border border-line bg-white p-6 shadow-[var(--shadow-lift)] sm:p-8">
      <div className="absolute -right-16 -top-16 -z-10 size-56 rounded-full bg-royal-50" aria-hidden />
      <div className="absolute -bottom-20 -left-10 -z-10 size-56 rounded-full bg-gold-50" aria-hidden />
      {uni && <div className="mb-5"><CollegeLogo college={uni} size="md" /></div>}
      <div className="grid items-center gap-6 sm:grid-cols-[auto_1fr]">
        {/* Phone */}
        <div className="animate-float mx-auto w-36 rounded-[1.75rem] border-[7px] border-slate-900 bg-white shadow-xl">
          <div className="mx-auto mt-1.5 h-1 w-10 rounded-full bg-slate-200" aria-hidden />
          <div className="p-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element -- DigiLocker logo */}
            <img loading="lazy" src="/logos/digilocker.svg" alt="" className="mx-auto h-7 w-auto" />
            <ul className="mt-2.5 grid gap-1.5">
              {["Degree", "Marksheets"].map((d) => (
                <li key={d} className="flex items-center gap-1.5 rounded-lg bg-surface p-1.5">
                  <FileCheck2 className="size-3.5 shrink-0 text-royal" aria-hidden />
                  <span className="flex-1 truncate text-xs font-semibold text-navy">{d}</span>
                  <CheckCircle2 className="size-3 shrink-0 text-success" aria-hidden />
                </li>
              ))}
            </ul>
            <p className="mt-2 flex items-center justify-center gap-1 rounded-md bg-green-50 py-1 text-xs font-semibold text-green-800"><ShieldCheck className="size-2.5" aria-hidden /> Verified</p>
          </div>
        </div>
        <div>
          <p className="font-display text-2xl font-bold leading-tight text-navy">Now access your online degree on</p>
          {/* eslint-disable-next-line @next/next/no-img-element -- DigiLocker logo */}
          <img loading="lazy" src="/logos/digilocker.svg" alt="DigiLocker" className="mt-2 h-11 w-auto" />
          <p className="mt-3 text-sm text-muted">Your academic journey, now in your DigiLocker — degree and marksheets issued digitally through NAD.</p>
          <ul className="mt-4 flex flex-wrap items-center gap-2">
            {/* eslint-disable-next-line @next/next/no-img-element -- recognition logos */}
            <li className="grid h-9 place-items-center rounded-lg bg-white px-2 ring-1 ring-line"><img loading="lazy" src="/img/logos/ugc-256.webp" alt="UGC" className="h-6 w-auto" /></li>
            {/* eslint-disable-next-line @next/next/no-img-element -- recognition logos */}
            <li className="grid h-9 place-items-center rounded-lg bg-white px-2 ring-1 ring-line"><img loading="lazy" src="/img/logos/naac-grade-a-plus-384.webp" alt="NAAC Grade A+" className="h-6 w-auto" /></li>
          </ul>
          <a href="#enquiry" className="btn-gold mt-5 min-h-10 px-5 py-2 text-sm">Apply Now</a>
        </div>
      </div>
    </div>
  );
}
