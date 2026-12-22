import { ArrowUpRight, ClipboardPen, GraduationCap, MessageCircle, Phone, PhoneCall, type LucideIcon } from "lucide-react";
import AdmissionEnquiryForm from "@/components/AdmissionEnquiryForm";
import type { College } from "@/data/colleges";
import { site } from "@/data/site";
import { inr } from "@/lib/format";

/** Enquiry form next to what happens after it is sent, with call and WhatsApp for people who would rather talk. */
export default function ApplySection({ college, programme }: { college: College; programme?: { title: string; courseId: string; facts: { value: string; label: string }[] } }) {
  const steps: { Icon: LucideIcon; title: string; text: string }[] = [
    { Icon: ClipboardPen, title: "Fill in the short form", text: "Only your name and mobile number are needed." },
    { Icon: PhoneCall, title: "Our counsellor calls you", text: "We check your eligibility and answer your questions for free." },
    { Icon: GraduationCap, title: "Choose and apply", text: programme ? "Get help with documents, fees and every admission step." : "Pick your course and get help with every admission step." },
  ];
  const facts = programme?.facts ?? [
    { value: String(college.courses.length), label: "programmes" },
    ...(college.hasFees ? [{ value: inr(college.minSemesterFee!), label: college.hasEbd ? "per semester, early bird" : "lowest semester fee" }] : []),
    { value: "Free", label: "counselling" },
  ];
  const contact = "group flex min-h-16 items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.07] p-3 pr-4 transition-colors hover:border-gold hover:bg-white/[0.12]";

  return (
    <section id="apply" className="section relative isolate scroll-mt-14 overflow-hidden bg-linear-to-br from-navy-900 via-navy to-[#234a86]">
      <svg viewBox="0 0 400 400" className="absolute -left-52 -top-52 -z-10 size-[38rem] text-white/[0.05]" fill="none" stroke="currentColor" strokeWidth="26" aria-hidden>
        <circle cx="200" cy="200" r="60" /><circle cx="200" cy="200" r="120" /><circle cx="200" cy="200" r="180" />
      </svg>
      <div className="absolute inset-y-0 right-0 -z-10 w-1/2 opacity-20 [background:radial-gradient(#f4b942_1.2px,transparent_1.4px)_0_0/20px_20px] [mask-image:linear-gradient(to_left,black,transparent)]" aria-hidden />

      <div className="container-x grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
        <div data-reveal="left">
          <p className="eyebrow text-gold"><span className="h-px w-6 bg-gold" aria-hidden /> Admissions open</p>
          <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-white sm:text-5xl">{programme ? "Apply for the" : "Apply to"} <span className="text-gold">{programme?.title ?? college.shortName}</span></h2>

          <dl className="mt-6 flex divide-x divide-white/20">
            {facts.map((f) => (
              <div key={f.label} className="flex flex-col px-4 first:pl-0 last:pr-0 sm:px-6">
                <dt className="order-2 mt-1 text-xs leading-snug text-slate-300 sm:text-sm">{f.label}</dt>
                <dd className="whitespace-nowrap text-xl font-extrabold lining-nums leading-none text-white sm:text-3xl">{f.value}</dd>
              </div>
            ))}
          </dl>

          <h3 className="mt-8 text-sm font-bold uppercase tracking-wider text-gold">What happens next</h3>
          <ol className="mt-4">
            {steps.map(({ Icon, title, text }, i) => (
              <li key={title} className="relative flex gap-4 pb-6 last:pb-0">
                {i < steps.length - 1 && <span className="absolute bottom-0 left-[1.45rem] top-12 border-l-2 border-dashed border-gold/60" aria-hidden />}
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-gold text-navy shadow-lg"><Icon className="size-5" aria-hidden /></span>
                <div className="pt-0.5">
                  <p className="text-lg font-bold leading-snug text-white">{title}</p>
                  <p className="mt-0.5 text-sm text-slate-300">{text}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-8 grid gap-3 min-[420px]:grid-cols-2">
            <a href={site.contact.phoneHref} className={contact}>
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-royal text-white"><Phone className="size-5" aria-hidden /></span>
              <span className="min-w-0"><span className="block text-xs text-slate-300">Prefer to talk?</span><span className="block whitespace-nowrap text-sm font-bold text-white sm:text-base">{site.contact.phone}</span></span>
            </a>
            <a href={`https://wa.me/${site.contact.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer" className={contact}>
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#1fa855] text-white"><MessageCircle className="size-5" aria-hidden /></span>
              <span className="min-w-0"><span className="block text-xs text-slate-300">Quick question?</span><span className="block text-sm font-bold text-white sm:text-base">Chat on WhatsApp</span></span>
              <ArrowUpRight className="ml-auto size-4 shrink-0 text-gold max-sm:hidden" aria-hidden />
            </a>
          </div>
        </div>

        <div data-reveal="right">
          <AdmissionEnquiryForm band defaultCollege={college.slug} defaultCourse={programme?.courseId} title={`Enquire about ${programme ? `the ${programme.title}` : college.shortName}`} subtitle="Get fees, eligibility and admission help for free." />
        </div>
      </div>
    </section>
  );
}
