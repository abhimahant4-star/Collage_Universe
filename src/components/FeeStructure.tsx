import { ChevronDown, Info, Receipt } from "lucide-react";
import type { College } from "@/data/colleges";
import type { Course, FeeSet, ProgrammeLevel } from "@/data/courses";
import { inr } from "@/lib/format";
import Image from "next/image";
import { cardImage } from "@/data/images";
import { imageUrl } from "@/data/colleges";

const LEVEL_TITLE: Record<ProgrammeLevel, string> = {
  Undergraduate: "UG Programmes",
  Diploma: "Diploma Programmes",
  Postgraduate: "PG Programmes",
};
const ORDER: ProgrammeLevel[] = ["Undergraduate", "Diploma", "Postgraduate"];

const cell = (n?: number) => (n ? inr(n) : "—");

/** Fees of one programme as rows, for screens too narrow for the wide table. */
export function FeeRows({ fees, className = "" }: { fees: FeeSet & { ebd?: FeeSet }; className?: string }) {
  const rows = [["Per semester", fees.semester, fees.ebd?.semester], ["Per year", fees.annual, fees.ebd?.annual], ["Full programme", fees.total, fees.ebd?.total]] as const;
  return (
    <table className={`w-full text-sm tabular-nums ${className}`}>
      {fees.ebd && (
        <thead>
          <tr className="text-xs text-muted">
            <td />
            <th scope="col" className="pb-1.5 text-right font-medium">Normal</th>
            <th scope="col" className="pb-1.5 pr-3 text-right font-semibold text-green-800">Early bird</th>
          </tr>
        </thead>
      )}
      <tbody>
        {rows.map(([label, normal, early]) => (
          <tr key={label} className="border-t border-line">
            <th scope="row" className="py-2.5 text-left font-medium text-ink">{label}</th>
            <td className="py-2.5 text-right font-semibold text-navy">{cell(normal)}</td>
            {fees.ebd && <td className="bg-green-50 py-2.5 pr-3 text-right font-bold text-green-800">{cell(early)}</td>}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Programme-wise fee tables, administrative charges and fee notes. */
export default function FeeStructure({ college, photos = [] }: { college: College; photos?: string[] }) {
  const feePhoto = (i: number) => (photos[i] ? imageUrl(photos[i]) : cardImage("fees"));
  const priced = college.courses.filter((c) => c.fees);
  const groups = ORDER.map((level) => ({ level, courses: priced.filter((c) => c.level === level) })).filter((g) => g.courses.length);

  return (
    <div className="grid gap-8">
      {college.feeSession && (
        <p className="mx-auto -mt-4 w-fit rounded-full bg-navy px-6 py-2.5 text-center text-sm font-semibold uppercase tracking-wider text-white sm:text-base">
          Academic session: <span className="whitespace-nowrap font-bold lining-nums text-gold">{college.feeSession}</span>
        </p>
      )}
      {college.hasFees ? (
        groups.map((g) => <FeeTable key={g.level} title={LEVEL_TITLE[g.level]} courses={g.courses} ebd={college.hasEbd} />)
      ) : (
        <div className="card flex flex-col items-start gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:pr-6">
          <div className="flex items-center gap-4">
            <span className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl">
              <Image src={feePhoto(0)} alt="" fill sizes="80px" className="object-cover" />
              <span className="absolute bottom-1 right-1 grid size-6 place-items-center rounded-md bg-gold text-navy shadow"><Info className="size-3.5" aria-hidden /></span>
            </span>
            <p className="text-muted">{college.feeNotes?.[0] ?? "Fee details are shared on request."}</p>
          </div>
          <a href="#enquiry" className="btn-primary shrink-0">Request fee details</a>
        </div>
      )}

      {(college.adminCharges?.length || (college.hasFees && college.feeNotes?.length)) && (
        <div className="grid gap-6 lg:grid-cols-2">
          {college.adminCharges?.length ? (
            <div className="card overflow-hidden">
              <h3 className="flex items-center gap-2 bg-navy px-5 py-3.5 text-sm font-semibold uppercase tracking-wider text-white">
                <Receipt className="size-4 text-gold" aria-hidden /> Administrative charges ({college.chargesFor ?? "UG & PG"})
              </h3>
              <table className="w-full text-sm">
                <caption className="sr-only">Administrative charges at {college.shortName}</caption>
                <tbody className="divide-y divide-line">
                  {college.adminCharges.map((a) => (
                    <tr key={a.label}>
                      <th scope="row" className="px-5 py-3 text-left font-medium text-ink">{a.label}</th>
                      <td className="px-5 py-3 text-right font-semibold text-navy">{a.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}
          {college.hasFees && college.feeNotes?.length ? (
            <div className="card self-start overflow-hidden">
              <div className="relative h-28 overflow-hidden">
                <Image src={feePhoto(1)} alt="" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
                <div className="absolute inset-0 bg-linear-to-t from-navy/70 to-transparent" aria-hidden />
              </div>
              <div className="p-6">
              <h3 className="flex items-center gap-2 font-semibold text-navy">
                <Info className="size-5 text-royal" aria-hidden /> {college.hasEbd ? "Early Bird Discount (EBD)" : "Fee notes"}
              </h3>
              <ul className="mt-4 grid gap-2.5">
                {college.feeNotes.map((n) => (
                  <li key={n} className="rounded-lg bg-gold-50 px-3.5 py-2.5 text-sm text-ink">{n}</li>
                ))}
              </ul>
              {college.hasEbd && <p className="mt-3 text-xs text-muted">*EBD percentage depends on when the fee is deposited. Confirm the applicable discount with our counsellor.</p>}
              </div>
            </div>
          ) : null}
        </div>
      )}

      {college.hasFees && (
        <p className="text-xs text-muted">
          Fees are in Indian Rupees as per the latest fee structure shared by the university and may be revised by the university. Please confirm before payment.
        </p>
      )}
    </div>
  );
}

function FeeTable({ title, courses, ebd }: { title: string; courses: Course[]; ebd: boolean }) {
  const th = "px-4 py-3 text-right font-semibold whitespace-nowrap";
  const td = "px-4 py-3 text-right tabular-nums whitespace-nowrap";
  const cols = (f?: FeeSet, strong = false) => (
    <>
      <td className={td}>{cell(f?.semester)}</td>
      <td className={td}>{cell(f?.annual)}</td>
      <td className={`${td} ${strong ? "font-bold text-navy" : "font-semibold"} bg-gold-50/60`}>{cell(f?.total)}</td>
    </>
  );

  return (
    <div className="card overflow-hidden">
      <h3 className="border-b border-line px-5 py-4 font-display text-xl font-semibold">{title}</h3>
      {/* Phones and tablets: tap a programme to see its fees */}
      <div className={`divide-y divide-line ${ebd ? "lg:hidden" : "md:hidden"}`}>
        {courses.map((c, i) => (
          <details key={c.id} open={i === 0} className="group [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex min-h-16 cursor-pointer list-none items-center gap-3 px-4 py-3 group-open:bg-gold-50">
              <span className="min-w-0 flex-1">
                <span className="block font-semibold leading-snug text-navy">{c.short}</span>
                <span className="block text-xs text-muted">{c.duration}</span>
              </span>
              <span className="shrink-0 text-right leading-tight">
                <span className="block font-bold tabular-nums text-navy">{cell(c.fees?.semester)}</span>
                <span className="text-xs text-muted">per semester</span>
              </span>
              <ChevronDown className="size-5 shrink-0 text-gold-600 transition-transform group-open:rotate-180" aria-hidden />
            </summary>
            {c.fees && <div className="px-4 pb-4 pt-3"><FeeRows fees={c.fees} /></div>}
          </details>
        ))}
      </div>
      <div className={`hidden overflow-x-auto ${ebd ? "lg:block" : "md:block"}`} tabIndex={0} role="region" aria-label={`${title} fee table (scrolls sideways on small screens)`}>
        <table className="w-full min-w-[640px] text-sm">
          <caption className="sr-only">{title} fees in Indian Rupees</caption>
          <thead className="bg-navy text-white">
            {ebd && (
              <tr className="border-b border-white/15 text-xs uppercase tracking-wider">
                <td colSpan={2} />
                <th scope="colgroup" colSpan={3} className="px-4 py-2 text-center font-semibold">Without EBD</th>
                <th scope="colgroup" colSpan={3} className="bg-royal-700 px-4 py-2 text-center font-semibold">With EBD</th>
              </tr>
            )}
            <tr>
              <th scope="col" className="px-4 py-3 text-left font-semibold">Programme</th>
              <th scope="col" className="px-4 py-3 text-left font-semibold">Duration</th>
              <th scope="col" className={th}>Semester</th>
              <th scope="col" className={th}>Annual</th>
              <th scope="col" className={th}>Lump sum</th>
              {ebd && (
                <>
                  <th scope="col" className={`${th} bg-royal-700`}>Semester</th>
                  <th scope="col" className={`${th} bg-royal-700`}>Annual</th>
                  <th scope="col" className={`${th} bg-royal-700`}>Lump sum</th>
                </>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {courses.map((c) => (
              <tr key={c.id} className="hover:bg-surface">
                <th scope="row" className="px-4 py-3 text-left font-semibold text-navy">
                  {c.short}
                  {!c.short.includes(c.name) && <span className="block text-xs font-normal text-muted">{c.name}</span>}
                </th>
                <td className="px-4 py-3 text-muted">{c.duration}</td>
                {cols(c.fees)}
                {ebd && cols(c.fees?.ebd, true)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
