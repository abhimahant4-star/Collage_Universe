import { ClipboardList } from "lucide-react";
import type { admissionDocuments } from "@/data/admissionDocuments";

/** Numbered checklist of admission documents: UG and PG side by side, or one wide list on a course page. */
export default function DocumentsPanel({ lists }: { lists: typeof admissionDocuments }) {
  const single = lists.length === 1;
  return (
    <div id="documents" className="mt-10 scroll-mt-28">
      <h3 data-reveal className="flex items-center justify-center gap-3 text-center font-display text-2xl font-bold text-navy sm:text-3xl">
        <span className="h-px w-8 shrink-0 bg-gold max-[359px]:hidden" aria-hidden /> Documents required for online admission <span className="h-px w-8 shrink-0 bg-gold max-[359px]:hidden" aria-hidden />
      </h3>
      <p className="mt-2 text-center text-muted">Keep clear scans or photos of these ready before you apply.</p>
      <div className={`mt-6 grid grid-cols-1 items-start gap-5 ${single ? "" : "lg:grid-cols-2"}`}>
        {lists.map((l) => (
          <div key={l.level} data-reveal className="min-w-0 overflow-hidden rounded-2xl border border-line bg-white shadow-[var(--shadow-card)]">
            <h4 className="flex items-center gap-3 border-b-[3px] border-gold bg-linear-to-r from-navy to-navy-700 px-4 py-4 text-lg font-bold text-white sm:px-5">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gold text-navy"><ClipboardList className="size-5" aria-hidden /></span>
              {l.title}
              <span className="ml-auto whitespace-nowrap rounded-full bg-white/10 px-2.5 py-0.5 text-sm font-bold lining-nums text-gold ring-1 ring-white/15">{l.documents.length} items</span>
            </h4>
            <ol className={`grid grid-cols-1 gap-x-6 px-4 py-2 sm:grid-cols-2 sm:px-5 ${single ? "lg:grid-cols-3" : ""}`}>
              {l.documents.map((d, i) => (
                <li key={d.name} className="flex min-w-0 items-center gap-3 border-b border-line py-2.5 text-[15px] leading-snug">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-navy text-xs font-bold lining-nums text-gold" aria-hidden>{i + 1}</span>
                  <span className="min-w-0 font-semibold text-navy">
                    {d.name}
                    {d.note && <span className="block text-xs font-medium text-muted">{d.note}</span>}
                  </span>
                  {d.optional && <span className="ml-auto shrink-0 rounded-full bg-gold-50 px-2 py-0.5 text-xs font-bold text-amber-800">Optional</span>}
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </div>
  );
}
