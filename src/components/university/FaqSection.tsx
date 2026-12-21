import { useId } from "react";
import { ArrowRight, BadgeCheck, BookOpen, Briefcase, Building2, CalendarCheck, ChevronDown, Clock, FileCheck2, Globe, GraduationCap, Headphones, IndianRupee, MapPin, MessageCircle, MessageCircleQuestion, MonitorPlay, Phone, type LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/ui";
import type { College } from "@/data/colleges";
import { site } from "@/data/site";

/** Icon for a question, picked from its words. */
function questionIcon(q: string): LucideIcon {
  const t = q.toLowerCase();
  if (/\bfees?\b|cost|emi|pay|scholarship|discount/.test(t)) return IndianRupee;
  if (/exam|test|date|deadline|when/.test(t)) return CalendarCheck;
  if (/valid|recogni|ugc|naac|approved|equal|government/.test(t)) return BadgeCheck;
  if (/job|placement|career/.test(t)) return Briefcase;
  if (/document|apply|admission process|deb|enrol/.test(t)) return FileCheck2;
  if (/eligib|qualif|who can/.test(t)) return GraduationCap;
  if (/where|located|visit/.test(t)) return MapPin;
  if (/abroad|website|portal/.test(t)) return Globe;
  if (/who runs/.test(t)) return Building2;
  if (/class|lecture|learn|lms|programmes online/.test(t)) return MonitorPlay;
  if (/course|programme|degree|speciali/.test(t)) return BookOpen;
  return MessageCircleQuestion;
}

/** Questions with one answer open at a time, beside a help card that stays in view. */
export default function FaqSection({ college }: { college: College }) {
  const group = useId();
  const contact = "flex min-h-14 items-center gap-3 rounded-xl border border-white/15 bg-white/[0.07] px-3 py-2.5 transition-colors hover:border-gold hover:bg-white/[0.12]";
  return (
    <section id="faq" className="section scroll-mt-14 bg-white">
      <div className="container-x">
        <div data-reveal>
          <SectionHeading eyebrow="FAQ" title="Frequently asked questions" text={`Quick answers about ${college.shortName}.`} />
        </div>
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[1.7fr_1fr] lg:gap-10">
          <div data-reveal="left" className="grid content-start gap-3">
            {college.faqs.map((f, i) => {
              const Icon = questionIcon(f.q);
              return (
                <details key={f.q} name={group} open={i === 0} className="group overflow-hidden rounded-2xl border border-line bg-white shadow-[var(--shadow-card)] transition-colors open:border-navy hover:border-gold open:hover:border-navy [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex min-h-16 cursor-pointer list-none items-center gap-3.5 px-4 py-3 font-bold leading-snug text-navy transition-colors group-open:bg-navy group-open:text-white sm:gap-4 sm:px-5 sm:text-lg">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gold-50 text-gold-600 transition-colors group-open:bg-gold group-open:text-navy"><Icon className="size-5" aria-hidden /></span>
                    <span className="flex-1">{f.q}</span>
                    <span className="grid size-8 shrink-0 place-items-center rounded-full border border-line text-navy transition duration-300 group-open:rotate-180 group-open:border-white/30 group-open:text-gold"><ChevronDown className="size-4" aria-hidden /></span>
                  </summary>
                  <p className="border-t-[3px] border-gold px-4 py-5 leading-7 text-ink sm:pl-[4.75rem] sm:pr-6">{f.a}</p>
                </details>
              );
            })}
          </div>

          <aside data-reveal="right" className="lg:sticky lg:top-44 lg:self-start">
            <div className="relative isolate overflow-hidden rounded-3xl border-b-4 border-gold bg-linear-to-br from-navy-900 via-navy to-navy-700 p-6 text-white shadow-[var(--shadow-lift)] sm:p-7">
              <MessageCircleQuestion className="absolute -right-8 -top-8 -z-10 size-40 text-white/[0.06]" aria-hidden />
              <span className="grid size-14 place-items-center rounded-2xl bg-gold text-navy shadow-lg"><Headphones className="size-7" aria-hidden /></span>
              <h3 className="mt-5 font-display text-2xl font-bold leading-tight text-white">Still have a question?</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">Ask our counsellor about {college.shortName} fees, eligibility or documents. It is free.</p>
              <div className="mt-5 grid gap-3 sm:max-lg:grid-cols-2">
                <a href={site.contact.phoneHref} className={contact}>
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-royal"><Phone className="size-4" aria-hidden /></span>
                  <span className="whitespace-nowrap font-bold">{site.contact.phone}</span>
                </a>
                <a href={`https://wa.me/${site.contact.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer" className={contact}>
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#1fa855]"><MessageCircle className="size-4" aria-hidden /></span>
                  <span className="font-bold">Chat on WhatsApp</span>
                </a>
              </div>
              <a href="#enquiry" className="btn-gold mt-4 w-full">Request a call back <ArrowRight className="size-4" aria-hidden /></a>
              <p className="mt-4 flex items-start gap-2 text-xs text-slate-300"><Clock className="mt-px size-3.5 shrink-0 text-gold" aria-hidden /> {site.contact.hours}</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
