import { ExternalLink, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/ui";
import { delay } from "./shared";

type Semester = { title: string; credits?: number; subjects: { name: string; credits?: number }[] };

/** Subjects of every semester as easy-to-scan lists. */
export default function SyllabusSection({ title, semesters, credits, source, modules }: { title: string; semesters: Semester[]; credits: number; source?: string; modules?: { title: string; text: string }[] }) {
  return (
    <section id="curriculum" className="section scroll-mt-14 bg-white">
      <div className="container-x">
        <div data-reveal><SectionHeading eyebrow="Syllabus & curriculum" title={`${title} syllabus`} text={credits ? `What you will study, semester by semester. ${credits} credits in total.` : "What you will study, semester by semester."} /></div>
        <ol className={`swipe-row mt-10 grid gap-5 sm:grid-cols-2 ${semesters.length > 4 ? "lg:grid-cols-3" : ""}`}>
          {semesters.map((sem, i) => (
            <li key={sem.title} data-reveal style={delay(i % 3)} className="overflow-hidden rounded-2xl border border-line bg-white shadow-[var(--shadow-card)] transition-all duration-300 hover:border-gold hover:shadow-[var(--shadow-lift)]">
              <div className="flex items-center gap-2 border-b-[3px] border-gold bg-linear-to-r from-navy to-navy-700 px-3.5 py-3.5 sm:gap-3 sm:px-5 text-white">
                <span className="grid size-9 shrink-0 sm:size-12 place-items-center rounded-full bg-gold text-xl font-extrabold lining-nums text-navy shadow" aria-hidden>{i + 1}</span>
                <h3 className="flex-1 whitespace-nowrap font-bold text-white sm:text-lg">{sem.title}</h3>
                <span className="shrink-0 rounded-full border border-white/25 bg-white/10 whitespace-nowrap px-2 py-1 text-[11px] font-bold lining-nums sm:px-2.5 sm:text-xs">{sem.credits ? `${sem.credits} credits` : `${sem.subjects.length} ${sem.subjects.length === 1 ? "subject" : "subjects"}`}</span>
              </div>
              <ul className="divide-y divide-line px-4 py-1.5 sm:px-5">
                {sem.subjects.map((s) => (
                  <li key={s.name} className="flex items-center gap-3 py-2.5 text-[15px] font-medium leading-snug text-ink">
                    <span className="size-2 shrink-0 rotate-45 rounded-[2px] bg-gold" aria-hidden />
                    <span className="flex-1">{s.name}</span>
                    {s.credits ? <span className="shrink-0 rounded-md bg-gold-50 px-2 py-0.5 text-xs font-bold lining-nums text-navy">{s.credits} cr</span> : null}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
        {modules && (
          <div data-reveal className="mt-6 overflow-hidden rounded-2xl border-2 border-gold bg-gold-50">
            <div className="flex items-center gap-3 bg-linear-to-r from-gold to-[#ffd877] px-4 py-3.5 text-navy sm:px-5">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-navy text-gold"><Sparkles className="size-5" aria-hidden /></span>
              <div>
                <h3 className="font-bold leading-snug text-navy sm:text-lg">Extra modules in this programme</h3>
                <p className="text-sm leading-snug">Practical GenAI learning, next to your semester subjects</p>
              </div>
            </div>
            <ul className="grid gap-3 p-4 sm:grid-cols-2 sm:p-5">
              {modules.map((m) => (
                <li key={m.title} className="flex gap-3 rounded-xl border border-line bg-white p-4">
                  <span className="mt-2 size-2 shrink-0 rotate-45 rounded-[2px] bg-gold" aria-hidden />
                  <div className="min-w-0"><h4 className="font-bold leading-snug text-navy">{m.title}</h4><p className="mt-1 text-sm leading-relaxed text-muted">{m.text}</p></div>
                </li>
              ))}
            </ul>
          </div>
        )}
        <p className="mt-6 text-center text-xs text-muted">
          {source ? <>Syllabus as published by Chandigarh University Online. <a href={source} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 underline">Source <ExternalLink className="size-3" aria-hidden /></a></> : "Indicative curriculum. The final syllabus and electives are set by the university."}
        </p>
      </div>
    </section>
  );
}
