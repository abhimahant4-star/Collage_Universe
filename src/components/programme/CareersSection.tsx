import Image from "next/image";
import { ArrowRight, BriefcaseBusiness, FileText, MessagesSquare } from "lucide-react";
import { SectionHeading } from "@/components/ui";
import { delay, Rings, wrapCard, wrapRow } from "./shared";

export type Career = { role: string; text: string; photo: string; salary?: string };

/** Job roles after the course, with published average salaries, and the job help we give. */
export default function CareersSection({ title, careers, source }: { title: string; careers: Career[]; source?: boolean }) {
  const amount = (s?: string) => parseFloat(s?.replace(/[^\d.]/g, "") ?? "") || 0;
  const top = Math.max(...careers.map((c) => amount(c.salary)));
  const help = [
    { Icon: FileText, text: "Resume building" },
    { Icon: MessagesSquare, text: "Interview preparation" },
    { Icon: BriefcaseBusiness, text: "Job opportunity guidance" },
  ];
  return (
    <section id="careers" className="section relative isolate scroll-mt-14 overflow-hidden bg-linear-to-br from-navy-900 via-navy to-[#234a86]">
      <Rings className="-right-52 -top-40 size-[38rem]" />
      <div className="container-x">
        <div data-reveal><SectionHeading light eyebrow="Career opportunities" title={`Careers after the ${title}`} text="Popular job roles for graduates of this programme." /></div>
        <ul className={wrapRow}>
          {careers.map((c, i) => (
            <li key={c.role} data-reveal style={delay(i % 3)} className={`group flex flex-col overflow-hidden rounded-2xl bg-white shadow-xl ${wrapCard(careers.length)}`}>
              <div className="relative h-40 shrink-0 overflow-hidden bg-navy">
                <Image src={c.photo} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 80vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="relative flex flex-1 flex-col border-t-[3px] border-gold p-5 pt-8">
                <span className="absolute -top-6 left-5 grid size-12 place-items-center rounded-xl bg-navy text-gold shadow-lg ring-4 ring-white"><BriefcaseBusiness className="size-5" aria-hidden /></span>
                <h3 className="text-lg font-bold leading-snug text-navy">{c.role}</h3>
                {c.salary ? (
                  <div className="mt-auto pt-3">
                    <p className="flex flex-wrap items-baseline justify-between gap-x-3"><span className="text-xs font-medium text-muted">Average salary</span><strong className="text-xl font-extrabold lining-nums text-navy">{c.salary}</strong></p>
                    <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-line" aria-hidden><span className="block h-full rounded-full bg-gold" style={{ width: `${(amount(c.salary) / top) * 100}%` }} /></span>
                  </div>
                ) : <p className="mt-1.5 text-sm leading-relaxed text-muted">{c.text}</p>}
              </div>
            </li>
          ))}
        </ul>
        {source && <p className="mt-6 text-center text-xs text-slate-300">Average annual salaries in India as published by Chandigarh University Online. Actual pay depends on experience, skills and employer.</p>}
        <div data-reveal className="mt-8 flex flex-col gap-5 rounded-2xl border border-white/15 bg-white/[0.07] p-5 lg:flex-row lg:items-center lg:justify-between lg:px-7">
          <p className="font-display text-xl font-bold text-white">We help you after your degree too</p>
          <ul className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-6">
            {help.map(({ Icon, text }) => <li key={text} className="flex items-center gap-2 text-sm font-semibold text-white"><Icon className="size-5 shrink-0 text-gold" aria-hidden /> {text}</li>)}
          </ul>
          <a href="#enquiry" className="btn-gold shrink-0">Talk to a counsellor <ArrowRight className="size-4" aria-hidden /></a>
        </div>
      </div>
    </section>
  );
}
