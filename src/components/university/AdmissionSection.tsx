import { BadgeCheck, BookOpen, CheckCircle2, CreditCard, FileCheck2, GraduationCap, Info, MessagesSquare, Send, type LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/ui";
import type { admissionDocuments } from "@/data/admissionDocuments";
import type { College } from "@/data/colleges";
import DocumentsPanel from "./DocumentsPanel";

/** Icon for an admission step, picked from its title. */
function stepIcon(title: string): LucideIcon {
  const t = title.toLowerCase();
  if (/choose|shortlist|pick/.test(t)) return BookOpen;
  if (/counsel|call|talk/.test(t)) return MessagesSquare;
  if (/enquir|request|register|sign/.test(t)) return Send;
  if (/document|apply|application|upload|form|deb/.test(t)) return FileCheck2;
  if (/fee|pay|seat/.test(t)) return CreditCard;
  if (/start|learn|lms|class|begin|select|confirm|enrol/.test(t)) return GraduationCap;
  return BadgeCheck;
}

/** How to get admission: joined step cards, then the checklists. No photos, navy and gold only. */
export default function AdmissionSection({ admission, eyebrow = "Admission information", title = "How to get admission", documents }: { admission: College["admission"]; eyebrow?: string; title?: string; documents: typeof admissionDocuments }) {
  const lists = [
    { Icon: GraduationCap, title: "Eligibility requirements", items: admission.eligibility },
    { Icon: Info, title: "Important information", items: admission.important },
  ];
  const cols = admission.process.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4";
  return (
    <section id="admission" className="section scroll-mt-14 bg-tint">
      <div className="container-x">
        <div data-reveal>
          <SectionHeading eyebrow={eyebrow} title={title} />
        </div>
        <ol className={`relative mt-10 grid gap-4 sm:grid-cols-2 sm:gap-5 ${cols}`}>
          {/* Line joining the steps */}
          <span className="absolute inset-x-10 top-[3.25rem] hidden border-t-2 border-dashed border-gold lg:block" aria-hidden />
          <span className="absolute bottom-10 left-11 top-10 border-l-2 border-dashed border-gold sm:hidden" aria-hidden />
          {admission.process.map((s, i) => {
            const Icon = stepIcon(s.title);
            return (
              <li key={s.title} data-reveal style={{ "--reveal-delay": `${i * 90}ms` } as React.CSSProperties} className="group relative rounded-2xl border border-line bg-white p-5 shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-[var(--shadow-lift)] max-sm:flex max-sm:gap-4 sm:p-6">
                <div className="flex shrink-0 items-start justify-between">
                  <span className="grid size-12 place-items-center rounded-full bg-navy text-gold shadow-md ring-4 ring-white transition-colors duration-300 group-hover:bg-gold group-hover:text-navy sm:size-14"><Icon className="size-6" aria-hidden /></span>
                  <span className="rounded-full bg-gold px-3 py-1 text-xs font-bold uppercase tracking-wider text-navy max-sm:hidden">Step {i + 1}</span>
                </div>
                <div className="min-w-0 sm:mt-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-gold-600 sm:hidden">Step {i + 1}</p>
                  <h3 className="text-lg font-bold leading-snug text-navy">{s.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.text}</p>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="mt-6 grid gap-5 lg:grid-cols-2">
          {lists.map(({ Icon, title: name, items }, i) => (
            <div key={name} data-reveal style={{ "--reveal-delay": `${i * 90}ms` } as React.CSSProperties} className="flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-[var(--shadow-card)]">
              <h3 className="flex items-center gap-3 border-b-[3px] border-gold bg-linear-to-r from-navy to-navy-700 px-5 py-4 text-lg font-bold text-white">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/10 text-gold ring-1 ring-white/20"><Icon className="size-5" aria-hidden /></span>
                {name}
              </h3>
              <ul className="divide-y divide-line px-5 py-2">
                {items.map((x) => (
                  <li key={x} className="flex gap-3 py-3 text-sm leading-relaxed text-ink">
                    <CheckCircle2 className="mt-0.5 size-[1.15rem] shrink-0 text-gold-600" aria-hidden /> {x}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <DocumentsPanel lists={documents} />
      </div>
    </section>
  );
}
