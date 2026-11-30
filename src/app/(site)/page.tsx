import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, BookOpenCheck, BriefcaseBusiness, CalendarCheck, CheckCircle2, Clock, Globe, GraduationCap, Headphones, Landmark, Phone, Quote, Sparkles, University } from "lucide-react";
import CountUp from "@/components/CountUp";
import LearningMockup from "@/components/LearningMockup";
import { CollegeLogo } from "@/components/ui";
import AdmissionEnquiryForm from "@/components/AdmissionEnquiryForm";
import CollegeCard from "@/components/CollegeCard";
import { FaqList, SectionHeading } from "@/components/ui";
import { benefitIcons, categoryIcons } from "@/components/icons";
import { colleges, imageUrl } from "@/data/colleges";
import { benefits, admissionSteps, homeFaqs, studyFlow, testimonials } from "@/data/content";
import { site } from "@/data/site";
import { inr } from "@/lib/format";

const partners = colleges.filter((c) => !c.sample);

/** Popular online programmes with the lowest semester fee across partner universities. */
const POPULAR = ["mba", "mca", "bba", "bca", "bcom", "mcom", "ba", "ma-english"];
const programmes = POPULAR.map((id) => {
  const offers = partners.flatMap((u) => u.courses.filter((c) => c.id === id).map((c) => ({ u, c })));
  if (!offers.length) return null;
  const fees = offers.map((o) => o.c.fees?.semester).filter((n): n is number => !!n);
  return { course: offers[0].c, universities: offers.length, fromFee: fees.length ? Math.min(...fees) : undefined };
}).filter((p) => p !== null);

const delay = (i: number, step = 90) => ({ "--reveal-delay": `${i * step}ms` }) as React.CSSProperties;

export default function HomePage() {
  const totalProgrammes = new Set(partners.flatMap((u) => u.courses.map((c) => c.id))).size;
  const ribbon = ["Valid for government jobs", "UGC-entitled universities", "Weekend exams", "Flexible class slots", "Assignments online", "WES evaluation support", "Job assistance", "24×7 support"];

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy">
        <Image src={imageUrl("1588196749597-9ff075ee6b5b")} alt="" fill priority sizes="100vw" className="-z-10 object-cover object-right opacity-45" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-navy via-navy/90 to-navy/45" aria-hidden />
        <div className="bg-dots absolute inset-0 -z-10" aria-hidden />
        <div className="absolute -right-24 top-10 -z-10 size-96 rounded-full bg-royal/30 blur-3xl" aria-hidden />
        <div className="absolute -bottom-32 left-1/3 -z-10 size-80 rounded-full bg-gold/15 blur-3xl" aria-hidden />
        <div className="container-x grid items-center gap-10 pb-28 pt-14 sm:pt-20 lg:grid-cols-[1.15fr_1fr] lg:gap-14 lg:pb-32 lg:pt-24">
          <div className="animate-rise">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3.5 py-1.5 text-sm text-slate-200">
              <span className="size-2 rounded-full bg-gold" aria-hidden /> Admissions open — online UG, PG & diploma programmes
            </p>
            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.1] text-white sm:text-5xl lg:text-6xl">
              Earn a recognised online degree — <span className="text-gold">on your schedule.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-slate-300">
              {site.name} helps you choose the right online degree from trusted universities — valid for government jobs, private jobs
              and higher studies, with weekend exams, flexible classes and 24×7 support.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#programmes" className="btn-gold whitespace-nowrap px-6 text-base">
                Explore Online Degrees <ArrowRight className="size-5" aria-hidden />
              </a>
              <a href="#enquiry" className="btn-ghost-light whitespace-nowrap px-6 text-base">
                Get Free Counselling
              </a>
            </div>
            <ul className="mt-10 grid max-w-lg grid-cols-1 gap-3 text-sm text-slate-200 sm:grid-cols-2">
              {["Valid for government jobs", "WES evaluation support", "Exams on Saturday & Sunday", "24×7 student support"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <CheckCircle2 className="size-5 shrink-0 text-gold" aria-hidden /> {t}
                </li>
              ))}
            </ul>
            <div className="mt-10 border-t border-white/10 pt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">Partner universities</p>
              <ul className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-3">
                {partners.map((u) => (
                  <li key={u.slug}>
                    <Link href={`/colleges/${u.slug}`} className="flex items-center gap-2 text-sm font-medium text-white/90 hover:text-gold">
                      <CollegeLogo college={u} /> <span className="hidden sm:inline">{u.shortName}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="animate-rise relative [animation-delay:120ms]">
            <div className="animate-float absolute -left-6 -top-5 z-10 hidden items-center gap-2 rounded-full bg-gold px-4 py-2 text-sm font-semibold text-navy shadow-lg sm:flex">
              <BadgeCheck className="size-4" aria-hidden /> UGC-entitled degrees
            </div>
            <div aria-hidden className="animate-float absolute -top-14 right-4 z-10 hidden items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[var(--shadow-lift)] [animation-delay:1.2s] lg:flex">
              <span className="grid size-10 place-items-center rounded-xl bg-royal-50 text-royal"><CalendarCheck className="size-5" /></span>
              <span className="text-xs"><span className="block font-semibold text-navy">Exam slot booked</span><span className="text-muted">Saturday · 10:00 AM</span></span>
            </div>
            <div aria-hidden className="animate-float absolute -bottom-20 right-6 z-10 hidden items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[var(--shadow-lift)] [animation-delay:2.4s] lg:flex">
              <span className="grid size-10 place-items-center rounded-xl bg-green-50 text-success"><CheckCircle2 className="size-5" /></span>
              <span className="text-xs"><span className="block font-semibold text-navy">Assignment submitted</span><span className="text-muted">Uploaded online · 2 min ago</span></span>
            </div>
            <AdmissionEnquiryForm compact title="Get Free Admission Counselling" subtitle="Tell us what you want to study — our advisor will call you back." />
          </div>
        </div>
      </section>

      {/* Stats card overlapping the hero */}
      <section aria-label={`${site.name} at a glance`} className="relative z-10 -mt-20">
        <div className="container-x">
          <dl data-reveal className="card grid grid-cols-2 gap-y-6 p-6 shadow-[var(--shadow-lift)] sm:p-8 lg:grid-cols-4 lg:divide-x lg:divide-line">
            {[
              { Icon: University, value: <CountUp to={partners.length} />, label: "Partner universities" },
              { Icon: GraduationCap, value: <CountUp to={totalProgrammes} suffix="+" />, label: "Online programmes" },
              { Icon: CalendarCheck, value: "Sat–Sun", label: "Weekend exams" },
              { Icon: Clock, value: "24×7", label: "Student support" },
            ].map(({ Icon, value, label }) => (
              <div key={label} className="flex items-center gap-3 sm:gap-4 lg:justify-center lg:px-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gold-50 text-gold-600 sm:size-12 sm:rounded-2xl">
                  <Icon className="size-6" aria-hidden />
                </span>
                <div className="flex flex-col">
                  <dt className="order-2 text-xs text-muted sm:text-sm">{label}</dt>
                  <dd className="whitespace-nowrap font-display text-xl font-bold text-navy sm:text-3xl">{value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Benefit ribbon */}
      <section aria-label="Key benefits" className="marquee mt-14 overflow-hidden border-y border-gold/40 bg-gold py-4">
        <div className="animate-marquee flex w-max">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1 ? true : undefined} className="flex shrink-0 items-center">
              {ribbon.map((t) => (
                <li key={t} className="flex items-center gap-6 whitespace-nowrap px-6 font-display text-lg font-bold text-navy">
                  {t} <Sparkles className="size-4 text-navy/50" aria-hidden />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </section>

      {/* Why College Universe */}
      <section className="section">
        <div className="container-x">
          <div data-reveal>
            <SectionHeading
              eyebrow={`Why ${site.name}`}
              title="Everything you need to study online, in one place"
              text="We don't just help you get admission — we support you from your first enquiry until you are job-ready."
            />
          </div>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <li data-reveal="zoom" className="relative isolate min-h-72 overflow-hidden rounded-2xl sm:col-span-2 lg:row-span-2">
              <Image src={imageUrl("1610484826967-09c5720778c7")} alt="Student attending an online class with headphones" fill sizes="(min-width: 1024px) 50vw, 100vw" className="-z-10 object-cover" />
              <div className="absolute inset-0 -z-10 bg-linear-to-t from-navy via-navy/40 to-transparent" aria-hidden />
              <div className="flex h-full flex-col justify-end p-7 sm:p-8">
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-gold px-3 py-1 text-xs font-semibold text-navy">
                  <BookOpenCheck className="size-3.5" aria-hidden /> 100% online learning
                </span>
                <p className="mt-3 max-w-sm font-display text-3xl font-bold leading-tight text-white">Study from anywhere — keep your job.</p>
                <p className="mt-2 max-w-sm text-sm text-slate-200">Classes, assignments and support online. Exams on weekends.</p>
              </div>
            </li>
            {benefits.map((b, i) => {
              const Icon = benefitIcons[b.icon];
              return (
                <li key={b.title} data-reveal style={delay(i % 4)} className="card card-hover group p-6">
                  <span className="grid size-12 place-items-center rounded-xl bg-navy text-gold transition-colors group-hover:bg-gold group-hover:text-navy">
                    <Icon className="size-6" aria-hidden />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-navy">{b.title}</h3>
                  <p className="mt-2 text-sm text-muted">{b.text}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Govt jobs + WES */}
      <section className="section relative isolate bg-navy">
        <div className="bg-dots absolute inset-0 -z-10" aria-hidden />
        <div className="container-x grid gap-6 lg:grid-cols-2">
          <article data-reveal="left" className="overflow-hidden rounded-3xl border border-white/10 bg-white/5">
            <div className="relative aspect-[16/7]">
              <Image src={imageUrl("1600880292203-757bb62b4baf")} alt="Professionals in an office meeting" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              <div className="absolute inset-0 bg-linear-to-t from-navy to-navy/10" aria-hidden />
              <span className="absolute bottom-5 left-8 grid size-14 place-items-center rounded-2xl bg-gold text-navy sm:left-10">
                <Landmark className="size-7" aria-hidden />
              </span>
            </div>
            <div className="p-8 pt-2 sm:p-10 sm:pt-2">
            <h2 className="mt-6 font-display text-3xl font-bold text-white">Valid for government jobs & higher studies</h2>
            <p className="mt-4 text-slate-300">
              Under the UGC Online Programmes Regulations, 2020, online degrees from recognised, UGC-entitled universities are equivalent
              to regular degrees. Use your degree for:
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {["Government jobs (central & state)", "Competitive exams", "Private sector jobs & promotions", "Higher studies (PG, PhD)"].map((t) => (
                <li key={t} className="flex items-center gap-2.5 text-white">
                  <CheckCircle2 className="size-5 shrink-0 text-gold" aria-hidden /> {t}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs text-slate-400">
              We help you confirm that your chosen programme is listed on the UGC-DEB entitled list before admission.
            </p>
            </div>
          </article>
          <article data-reveal="right" className="overflow-hidden rounded-3xl border border-white/10 bg-white/5">
            <div className="relative aspect-[16/7]">
              <Image src={imageUrl("1584697964358-3e14ca57658b")} alt="Student studying in a library" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              <div className="absolute inset-0 bg-linear-to-t from-navy to-navy/10" aria-hidden />
              <span className="absolute bottom-5 left-8 grid size-14 place-items-center rounded-2xl bg-royal text-white sm:left-10">
                <Globe className="size-7" aria-hidden />
              </span>
            </div>
            <div className="p-8 pt-2 sm:p-10 sm:pt-2">
            <h2 className="mt-6 font-display text-3xl font-bold text-white">WES evaluation support for going abroad</h2>
            <p className="mt-4 text-slate-300">
              World Education Services (WES) evaluates Indian degrees for study, work and immigration in the USA and Canada. If you plan
              to move abroad, our team guides you through:
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {["Choosing a suitable programme", "Requesting official transcripts", "Preparing your WES application", "Next steps after evaluation"].map((t) => (
                <li key={t} className="flex items-center gap-2.5 text-white">
                  <CheckCircle2 className="size-5 shrink-0 text-gold" aria-hidden /> {t}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs text-slate-400">WES evaluates every application individually; the evaluation result is decided by WES.</p>
            </div>
          </article>
        </div>
      </section>

      {/* How online study works */}
      <section className="section">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div data-reveal="left">
            <LearningMockup />
          </div>
          <div>
            <div data-reveal>
              <SectionHeading align="left" eyebrow="Learn while you earn" title="How online study works" text="Study at your own pace, around your job and family." />
            </div>
            <ol className="mt-8 grid gap-6">
              {studyFlow.map((s, i) => (
                <li key={s.title} data-reveal="right" style={delay(i, 110)} className="flex gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-royal font-display text-lg font-bold text-white">{i + 1}</span>
                  <div>
                    <h3 className="text-lg font-semibold text-navy">{s.title}</h3>
                    <p className="mt-1 text-muted">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Popular programmes */}
      <section id="programmes" className="section scroll-mt-28 bg-white">
        <div className="container-x">
          <div data-reveal>
            <SectionHeading eyebrow="Online programmes" title="Popular online degrees" text="Fees shown are the lowest semester fee among our partner universities." />
          </div>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {programmes.map(({ course, universities, fromFee }, i) => {
              const Icon = categoryIcons[course.category];
              return (
                <li key={course.id} data-reveal style={delay(i % 4)}>
                  <Link href={`/colleges?course=${course.id}`} className="card card-hover group flex h-full flex-col p-6">
                    <div className="flex items-center justify-between">
                      <span className="grid size-11 place-items-center rounded-xl bg-royal-50 text-royal transition-colors group-hover:bg-royal group-hover:text-white">
                        <Icon className="size-5" aria-hidden />
                      </span>
                      <span className="rounded-full bg-surface px-2.5 py-1 text-xs font-medium text-muted">{course.level === "Postgraduate" ? "PG" : course.level === "Diploma" ? "Diploma" : "UG"}</span>
                    </div>
                    <h3 className="mt-5 font-display text-2xl font-bold text-navy">{course.short}</h3>
                    <p className="mt-1 text-sm text-muted">{course.name}</p>
                    <p className="mt-1 text-sm text-muted">{course.duration}</p>
                    <div className="mt-auto flex items-end justify-between gap-3 pt-6">
                      <p className="text-sm text-muted">
                        {fromFee ? (
                          <>
                            From <span className="block font-display text-xl font-bold text-navy">{inr(fromFee)}</span>per semester
                          </>
                        ) : (
                          "Fee on request"
                        )}
                      </p>
                      <span className="text-right text-xs font-semibold text-royal">
                        {universities} {universities === 1 ? "university" : "universities"}
                        <ArrowRight className="ml-auto mt-1 size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                      </span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Partner universities */}
      <section className="section">
        <div className="container-x">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div data-reveal>
              <SectionHeading align="left" eyebrow="Our partner universities" title="Choose from trusted universities" text="Compare programmes, fees and payment options — our advisors help you pick the best fit." />
            </div>
            <Link href="/colleges" data-reveal className="btn-outline shrink-0">
              View all colleges <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {partners.map((c, i) => (
              <div key={c.slug} data-reveal style={delay(i)}>
                <CollegeCard college={c} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Job assistance + 24x7 support */}
      <section className="section bg-white">
        <div className="container-x grid gap-6 md:grid-cols-2">
          <div data-reveal="left" className="overflow-hidden rounded-3xl bg-gold-50">
            <div className="relative aspect-[16/8]">
              <Image src={imageUrl("1531482615713-2afd69097998")} alt="Young professionals working together on laptops" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="flex flex-col gap-5 p-8 sm:flex-row sm:items-start sm:p-10">
            <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-gold text-navy">
              <BriefcaseBusiness className="size-7" aria-hidden />
            </span>
            <div>
              <h2 className="font-display text-2xl font-bold">Job assistance after your degree</h2>
              <p className="mt-3 text-muted">Resume building, interview preparation and guidance on job opportunities — so your degree turns into a better career.</p>
            </div>
            </div>
          </div>
          <div data-reveal="right" className="overflow-hidden rounded-3xl bg-royal-50">
            <div className="relative aspect-[16/8]">
              <Image src={imageUrl("1573497019940-1c28c88b4f3e")} alt="Smiling student support advisor" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-[center_28%]" />
            </div>
            <div className="flex flex-col gap-5 p-8 sm:flex-row sm:items-start sm:p-10">
            <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-royal text-white">
              <Headphones className="size-7" aria-hidden />
            </span>
            <div>
              <h2 className="font-display text-2xl font-bold">24×7 student support</h2>
              <p className="mt-3 text-muted">Call, WhatsApp or email us any time — for admission, classes, assignments or exams.</p>
              <a href={site.contact.phoneHref} className="mt-4 inline-flex items-center gap-2 font-semibold text-royal hover:underline">
                <Phone className="size-4" aria-hidden /> {site.contact.phone}
              </a>
            </div>
            </div>
          </div>
        </div>
      </section>

      {/* Admission process */}
      <section className="section relative isolate bg-navy">
        <div className="bg-dots absolute inset-0 -z-10" aria-hidden />
        <div className="container-x">
          <div data-reveal>
            <SectionHeading light eyebrow="How to join" title="Start your online degree in 4 easy steps" />
          </div>
          <ol className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
            <span className="absolute left-[12.5%] right-[12.5%] top-7 hidden h-px bg-white/20 md:block" aria-hidden />
            {admissionSteps.map((s, i) => (
              <li key={s.title} data-reveal style={delay(i, 130)} className="relative text-center">
                <span className="relative mx-auto grid size-14 place-items-center rounded-full border-4 border-navy bg-gold font-display text-xl font-bold text-navy ring-1 ring-gold/40">
                  {i + 1}
                </span>
                <h3 className="mt-5 text-lg font-semibold text-white">{s.title}</h3>
                <p className="mx-auto mt-2 max-w-60 text-sm text-slate-300">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Testimonials (sample) */}
      <section className="section bg-white">
        <div className="container-x">
          <div data-reveal>
            <SectionHeading eyebrow="Student stories" title="What our students say" />
          </div>
          <p className="mt-3 text-center text-xs text-muted">Sample testimonials — to be replaced with genuine student feedback.</p>
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <li key={t.name} data-reveal style={delay(i, 120)} className="card flex flex-col p-7">
                <Quote className="size-8 text-gold" aria-hidden />
                <blockquote className="mt-4 flex-1 text-ink">“{t.quote}”</blockquote>
                <div className="mt-6 flex items-center gap-3 border-t border-line pt-5">
                  <span className="grid size-11 place-items-center rounded-full bg-royal-50 font-semibold text-royal" aria-hidden>
                    {t.name[0]}
                  </span>
                  <div>
                    <p className="font-semibold text-navy">{t.name}</p>
                    <p className="text-sm text-muted">{t.detail}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div data-reveal="left">
            <SectionHeading align="left" eyebrow="FAQ" title="Questions about online degrees" text="Still unsure? Our advisors are available 24×7 to help." />
            <a href="#enquiry" className="btn-primary mt-8">Ask an advisor <ArrowRight className="size-4" aria-hidden /></a>
          </div>
          <div data-reveal="right">
            <FaqList items={homeFaqs} />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section pt-0">
        <div className="container-x">
          <div data-reveal="zoom" className="relative isolate overflow-hidden rounded-3xl bg-navy px-6 py-16 text-center sm:px-12 sm:py-20">
            <Image src={imageUrl("1543269865-cbf427effbad")} alt="" fill sizes="100vw" className="-z-20 object-cover opacity-30" />
            <div className="absolute inset-0 -z-10 bg-navy/70" aria-hidden />
            <div className="absolute -right-20 -top-20 -z-10 size-72 rounded-full bg-royal/30 blur-3xl" aria-hidden />
            <div className="absolute -bottom-24 -left-16 -z-10 size-72 rounded-full bg-gold/20 blur-3xl" aria-hidden />
            <h2 className="mx-auto max-w-2xl font-display text-3xl font-bold text-white sm:text-4xl">Your degree. Your schedule. Your future.</h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-slate-300">
              Talk to a {site.name} advisor today — free guidance on the right online degree, university and fees for you.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <a href="#enquiry" className="btn-gold px-6 text-base">Get Free Counselling <ArrowRight className="size-5" aria-hidden /></a>
              <a href={site.contact.phoneHref} className="btn-ghost-light px-6 text-base"><Phone className="size-5" aria-hidden /> {site.contact.phone}</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
