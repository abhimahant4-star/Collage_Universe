import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  BellRing,
  BriefcaseBusiness,
  CalendarCheck,
  CheckCircle2,
  Clock,
  FileText,
  Globe,
  GraduationCap,
  Handshake,
  Headphones,
  IndianRupee,
  Landmark,
  Lightbulb,
  Linkedin,
  Mail,
  MessageCircle,
  MessagesSquare,
  Phone,
  PhoneCall,
  Quote,
  Sparkles,
  TrendingUp,
  University,
  Users,
} from "lucide-react";
import AdmissionEnquiryForm from "@/components/AdmissionEnquiryForm";
import ParticlesBg from "@/components/ParticlesBg";
import Aurora from "@/components/Aurora";
import CountUp from "@/components/CountUp";
import LearningMockup from "@/components/LearningMockup";
import HeroSlider, { type Slide } from "@/components/home/HeroSlider";
import ProgramExplorer, { type ProgramCard } from "@/components/home/ProgramExplorer";
import { CollegeLogo, FaqList, SectionHeading } from "@/components/ui";
import { benefitIcons } from "@/components/icons";
import { colleges, imageUrl } from "@/data/colleges";
import type { CategoryId } from "@/data/categories";
import { admissionSteps, benefits, homeFaqs, studyFlow, testimonials } from "@/data/content";
import { site } from "@/data/site";
import { inr } from "@/lib/format";

const partners = colleges.filter((c) => !c.sample);

/* ── Programme cards: every course offered by a partner university ───────── */
const CATEGORY_IMAGE: Record<CategoryId, string> = {
  management: "1556761175-b413da4baf72",
  "computer-applications": "1516321318423-f06f85e504b3",
  commerce: "1434030216411-0b793f4b4173",
  arts: "1521587760476-6c12a4b040da",
  science: "1501504905252-473c47e087f8",
  education: "1571260899304-425eee4c7efc",
  engineering: "1581091226825-a6a2a5aee158",
  medical: "1576091160550-2173dba999ef",
};
const COURSE_IMAGE: Record<string, string> = {
  "ma-jmc": "1499951360447-b19be8fe80f5",
  "ba-jmc": "1499951360447-b19be8fe80f5",
  "ma-english": "1488190211105-8b0e65b80b4e",
  "ma-history": "1521587760476-6c12a4b040da",
  "ma-economics": "1427504494785-3a9ca7044f45",
  "ma-polsci": "1564981797816-1043664bf78d",
  "ma-sociology": "1543269865-cbf427effbad",
  "ma-hindi": "1513258496099-48168024aec0",
  mlib: "1568792923760-d70635a89fdc",
  ba: "1571260899304-425eee4c7efc",
  "msc-maths": "1509062522246-3755977927d7",
  "mba-capm-pwc": "1552664730-d307ca884978",
  "bba-microsoft": "1531482615713-2afd69097998",
  "bca-microsoft": "1600880292203-757bb62b4baf",
  "mca-microsoft": "1517486808906-6ca8b3f04846",
  dba: "1573497019940-1c28c88b4f3e",
  dca: "1588196749597-9ff075ee6b5b",
  decce: "1580582932707-520aed937b7b",
};
const ORDER = ["mba", "mca", "msc-data-science", "mcom", "ma-english", "ma-jmc", "bba", "bca", "bcom", "ba", "ba-jmc", "dba", "dca"];

const programs: ProgramCard[] = Array.from(new Set(partners.flatMap((u) => u.courses.map((c) => c.id))))
  .map((id) => {
    const offers = partners.flatMap((u) => u.courses.filter((c) => c.id === id).map((c) => ({ u, c })));
    const sem = offers.map((o) => o.c.fees?.semester).filter((n): n is number => !!n);
    const ebd = offers
      .map((o) => (o.c.fees?.ebd?.total && o.c.fees.total ? Math.round((1 - o.c.fees.ebd.total / o.c.fees.total) * 100) : 0))
      .filter(Boolean);
    const c = (offers.find((o) => o.c.fees) ?? offers[0]).c;
    return {
      id,
      short: c.short,
      name: c.name,
      level: c.level,
      duration: c.duration,
      image: imageUrl(COURSE_IMAGE[id] ?? CATEGORY_IMAGE[c.category]),
      fromFee: sem.length ? inr(Math.min(...sem)) : undefined,
      ebdPct: ebd.length ? Math.max(...ebd) : undefined,
      universities: offers.map((o) => ({ slug: o.u.slug, name: o.u.shortName, logo: o.u.logo })),
    };
  })
  .sort((a, b) => (ORDER.indexOf(a.id) + 1 || 99) - (ORDER.indexOf(b.id) + 1 || 99));

const slides: Slide[] = [
  {
    image: imageUrl("1588196749597-9ff075ee6b5b"),
    eyebrow: "Admissions open · Online UG, PG & diploma",
    title: "Earn a UGC-entitled online degree",
    highlight: "from top universities.",
    text: `Compare ${partners.map((p) => p.shortName).join(", ").replace(/, ([^,]*)$/, " and $1")} — with free, honest counselling from ${site.name}.`,
    points: ["Valid for government jobs", "WES evaluation support", "Exams on Saturday & Sunday", "24×7 student support"],
    cta: { label: "Explore Programmes", href: "#programmes" },
  },
  {
    image: imageUrl("1600880292203-757bb62b4baf"),
    eyebrow: "Recognised like a regular degree",
    title: "Valid for government jobs",
    highlight: "& higher studies.",
    text: "Under the UGC Online Programmes Regulations, 2020, online degrees from entitled universities are equivalent to regular degrees.",
    points: ["Central & state government jobs", "Competitive exams", "Private sector promotions", "PG & PhD admissions"],
    cta: { label: "Know More", href: "#recognition" },
  },
  {
    image: imageUrl("1610484826967-09c5720778c7"),
    eyebrow: "Learn while you earn",
    title: "Flexible classes,",
    highlight: "weekend exams.",
    text: "Choose class slots that suit you, submit assignments online and take exams on Saturdays and Sundays — without leaving your job.",
    points: ["Flexible class slots", "Assignments & tasks online", "Exams on weekends", "Job assistance"],
    cta: { label: "How It Works", href: "#how-it-works" },
  },
  {
    image: imageUrl("1552664730-d307ca884978"),
    eyebrow: "Beyond admission",
    title: "Job assistance &",
    highlight: "24×7 support.",
    text: "Resume building, interview preparation and job guidance after your degree — and a support team that answers day or night.",
    points: ["Resume & interview help", "Job opportunity guidance", "Call, WhatsApp & email support", "Admission tracking updates"],
    cta: { label: "Get Free Counselling", href: "#enquiry" },
  },
];

const careerSupport = [
  { Icon: FileText, title: "Resume building", text: "Create a professional resume that highlights your new degree." },
  { Icon: MessagesSquare, title: "Interview preparation", text: "Practice common interview questions with guidance." },
  { Icon: BriefcaseBusiness, title: "Job opportunity guidance", text: "Get pointers to openings that match your profile." },
  { Icon: Linkedin, title: "LinkedIn profile help", text: "Present your skills and degree the right way online." },
  { Icon: TrendingUp, title: "Career counselling", text: "Plan your next step — promotion, switch or higher study." },
];

const supportFeatures = [
  { img: "1610484826967-09c5720778c7", Icon: Clock, title: "Help at any hour", text: "Questions about courses, fees or deadlines answered 24×7." },
  { img: "1522202176988-66273c2fd55f", Icon: MessageCircle, title: "WhatsApp support", text: "Message us any time and get quick replies." },
  { img: "1573497019940-1c28c88b4f3e", Icon: PhoneCall, title: "Call support", text: "Talk directly to an advisor for personal help." },
  { img: "1516321318423-f06f85e504b3", Icon: Mail, title: "Email support", text: "Share documents and queries and track our response." },
  { img: "1434030216411-0b793f4b4173", Icon: BellRing, title: "Admission updates", text: "Stay informed about your application status." },
  { img: "1501504905252-473c47e087f8", Icon: IndianRupee, title: "Fee & document help", text: "Guidance on payment options and paperwork." },
];

const whyOnline = [
  { image: "1488190211105-8b0e65b80b4e", Icon: BriefcaseBusiness, title: "Work and study together", text: "Keep your job and income while earning your degree." },
  { image: "1552664730-d307ca884978", Icon: TrendingUp, title: "Better career growth", text: "Qualify for promotions, higher pay and government jobs." },
  { image: "1499951360447-b19be8fe80f5", Icon: Lightbulb, title: "Learn job-ready skills", text: "Industry-relevant programmes you can apply at work right away." },
];

const delay = (i: number, step = 90) => ({ "--reveal-delay": `${i * step}ms` }) as React.CSSProperties;

export default function HomePage() {
  const totalProgrammes = programs.length;

  return (
    <>
      {/* 1. Full-width image slider */}
      <HeroSlider
        slides={slides}
        trust={
          <div className="mt-10 flex flex-col gap-3 border-t border-white/15 pt-6 lg:flex-row lg:items-center lg:gap-5">
            <p className="shrink-0 text-xs font-semibold uppercase tracking-[0.16em] text-slate-300">Our partner universities</p>
            <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:flex lg:flex-wrap">
              {partners.map((u) => (
                <li key={u.slug} className="[&_span]:w-full [&_span]:justify-center lg:[&_span]:w-auto">
                  <Link href={`/colleges/${u.slug}`} aria-label={u.name} className="block transition-transform hover:-translate-y-0.5">
                    <CollegeLogo college={u} size="md" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        }
      />

      {/* 2. Highlights card overlapping the hero */}
      <section aria-label={`${site.name} at a glance`} className="relative z-10 -mt-14 bg-linear-to-b from-transparent from-50% to-[#eef3ff] to-50%">
        <div className="container-x">
          <dl data-reveal className="card grid grid-cols-2 gap-y-6 p-6 shadow-[var(--shadow-lift)] sm:p-8 lg:grid-cols-4 lg:divide-x lg:divide-line">
            {[
              { Icon: University, value: <CountUp to={partners.length} />, label: "Partner universities" },
              { Icon: GraduationCap, value: <CountUp to={totalProgrammes} suffix="+" />, label: "Online programmes" },
              { Icon: CalendarCheck, value: "Sat–Sun", label: "Weekend exams" },
              { Icon: Headphones, value: "24×7", label: "Student support" },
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

      {/* 3. Partner universities with logos */}
      <section className="section relative isolate overflow-hidden bg-tint">
        <Aurora />
        <ParticlesBg />
        <div className="container-x">
          <div data-reveal>
            <SectionHeading eyebrow="Partner universities" title="Learn from India's leading universities" text="Compare programmes, fees and recognition — and choose the university that fits your goals." />
          </div>
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {partners.map((u, i) => (
              <li key={u.slug} data-reveal style={delay(i)} className="card card-hover group flex flex-col overflow-hidden">
                <div className="relative h-44 overflow-hidden">
                  <Image src={u.image} alt="" fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-linear-to-t from-navy/85 via-navy/25 to-transparent" aria-hidden />
                  {u.mode && <span className="absolute right-3 top-3 rounded-full bg-gold px-2.5 py-0.5 text-[11px] font-bold text-navy">{u.mode}</span>}
                  <div className="absolute inset-x-4 bottom-4"><CollegeLogo college={u} size="lg" /></div>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-xl font-bold leading-snug">{u.name}</h3>
                  <p className="mt-1 text-sm text-muted">{u.location}</p>
                  <ul className="mt-4 flex flex-wrap gap-1.5 text-xs font-medium">
                    {u.recognition && <li className="inline-flex items-center gap-1 rounded-full bg-green-50 px-2.5 py-1 text-green-800"><BadgeCheck className="size-3.5" aria-hidden /> {u.recognition}</li>}
                    <li className="rounded-full bg-royal-50 px-2.5 py-1 text-royal-700">{u.courses.length} programmes</li>
                    {u.hasEbd && <li className="rounded-full bg-gold-50 px-2.5 py-1 text-amber-800">Early bird discount</li>}
                  </ul>
                  <p className="mt-4 text-sm text-muted">
                    {u.hasFees ? <>Fees from <strong className="text-navy">{inr(u.minSemesterFee!)}</strong> / semester</> : "Fees on request"}
                  </p>
                  <Link href={`/colleges/${u.slug}`} className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-royal hover:underline">
                    View programmes & fees <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. Programme explorer */}
      <section id="programmes" className="section relative isolate scroll-mt-28 overflow-hidden bg-tint-warm">
        <Aurora flip />
        <ParticlesBg />
        <div className="container-x">
          <div data-reveal>
            <SectionHeading eyebrow="Online programmes" title="Explore online degree programmes" text="Postgraduate, undergraduate and diploma programmes from our partner universities. Fees shown are the lowest semester fee." />
          </div>
          <div className="mt-10" data-reveal>
            <ProgramExplorer programs={programs} />
          </div>
        </div>
      </section>

      {/* Free career counselling (enquiry form) */}
      <section id="enquiry-section" className="section relative isolate scroll-mt-24 overflow-hidden bg-navy">
        <Image src={imageUrl("1522202176988-66273c2fd55f")} alt="" fill sizes="100vw" className="-z-20 object-cover opacity-25" />
        <div className="absolute inset-0 -z-10 bg-linear-to-br from-navy via-navy/90 to-royal/40" aria-hidden />
        <ParticlesBg variant="dark" />
        <div className="container-x grid items-center gap-12 lg:grid-cols-[1fr_1.05fr]">
          <div data-reveal="left">
            <p className="eyebrow text-gold"><span className="h-px w-6 bg-gold" aria-hidden /> Free career counselling</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-5xl">Not sure which online degree is right for you?</h2>
            <p className="mt-5 text-lg text-slate-300">Share a few details and a {site.name} advisor will call you back — free, with honest advice and no pressure.</p>
            <ul className="mt-8 grid gap-3">
              {[
                { img: "1573497019940-1c28c88b4f3e", Icon: Headphones, t: "Talk to our counsellor", d: "One-to-one guidance on the right programme and university for you." },
                { img: "1501504905252-473c47e087f8", Icon: IndianRupee, t: "Compare fees & universities", d: "Side-by-side fees, payment options and early bird discounts." },
                { img: "1600880292203-757bb62b4baf", Icon: Landmark, t: "Check government-job validity", d: "We help you confirm UGC entitlement before you enrol." },
              ].map((x, i) => (
                <li key={x.t} data-reveal style={delay(i, 90)} className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/5 p-3 pr-4 backdrop-blur transition-colors hover:border-gold/60 hover:bg-white/10">
                  <span className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl shadow-sm ring-1 ring-white/20">
                    <Image src={imageUrl(x.img)} alt="" fill sizes="80px" className="object-cover" />
                    <span className="absolute bottom-1 right-1 grid size-6 place-items-center rounded-md bg-gold text-navy shadow">
                      <x.Icon className="size-3.5" aria-hidden />
                    </span>
                  </span>
                  <span>
                    <span className="block text-base font-bold text-white">{x.t}</span>
                    <span className="mt-0.5 block text-xs text-slate-300">{x.d}</span>
                  </span>
                </li>
              ))}
              {/* Highlighted WES tile */}
              <li data-reveal style={delay(3, 90)} className="relative flex items-center gap-4 overflow-hidden rounded-2xl border-2 border-gold bg-gold/15 p-3 pr-4 shadow-[0_0_0_4px_rgb(244_185_66/0.12)] backdrop-blur">
                <span className="grid h-16 w-20 shrink-0 place-items-center rounded-xl bg-white p-2 shadow-sm">
                  {/* eslint-disable-next-line @next/next/no-img-element -- official WES logo (authorised use) */}
                  <img src="/logos/wes.svg" alt="World Education Services (WES) logo" className="h-full w-auto" />
                </span>
                <span>
                  <span className="flex flex-wrap items-center gap-2 text-base font-bold text-white">
                    Plan WES evaluation & study abroad
                    <span className="rounded-full bg-gold px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-navy">Popular</span>
                  </span>
                  <span className="mt-0.5 block text-xs text-slate-200">Guidance to get your degree evaluated by World Education Services for the USA & Canada.</span>
                </span>
              </li>
            </ul>
            <p className="mt-8 flex items-center gap-2 text-sm text-slate-300">
              <Phone className="size-4 text-gold" aria-hidden /> Prefer to talk now? Call <a href={site.contact.phoneHref} className="font-semibold text-white hover:text-gold">{site.contact.phone}</a>
            </p>
          </div>
          <div data-reveal="right" className="relative">
            <div className="animate-float absolute -left-4 -top-5 z-10 hidden items-center gap-2 rounded-full bg-gold px-4 py-2 text-sm font-semibold text-navy shadow-lg sm:flex">
              <BadgeCheck className="size-4" aria-hidden /> 100% free counselling
            </div>
            <AdmissionEnquiryForm title="Sign up for free career counselling" subtitle="Tell us what you want to study — an expert advisor will call you back." />
          </div>
        </div>
      </section>

      {/* 5. Why College Universe — image cards */}
      <section className="section relative isolate overflow-hidden bg-tint">
        <Aurora />
        <ParticlesBg />
        <div className="container-x">
          <div data-reveal>
            <SectionHeading eyebrow={`Why ${site.name}?`} title="Everything you need to study online" text="We help you choose the right university, complete admission and succeed in your programme — and we stay with you afterwards." />
          </div>
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((b, i) => {
              const Icon = benefitIcons[b.icon];
              return (
                <li key={b.title} data-reveal style={delay(i % 4, 90)} className="card card-hover group relative overflow-hidden">
                  <div className="relative h-40 overflow-hidden">
                    <Image src={imageUrl(b.image)} alt="" fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-linear-to-t from-navy/70 to-transparent" aria-hidden />
                  </div>
                  <span className="absolute left-5 top-[136px] z-10 grid size-12 place-items-center rounded-2xl bg-gold text-navy shadow-lg ring-4 ring-white">
                    <Icon className="size-6" aria-hidden />
                  </span>
                  <div className="p-5 pt-9">
                    <h3 className="text-lg font-semibold text-navy">{b.title}</h3>
                    <p className="mt-2 text-sm text-muted">{b.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 6. Stats band with photo */}
      <section className="relative isolate overflow-hidden py-20">
        <Image src={imageUrl("1427504494785-3a9ca7044f45")} alt="" fill sizes="100vw" className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-navy/88" aria-hidden />
        <div className="container-x">
          <p data-reveal className="text-center font-display text-3xl font-bold text-white sm:text-4xl">{site.name}: your partner in online education</p>
          <dl className="mt-12 grid grid-cols-2 gap-8 lg:grid-cols-4">
            {[
              { v: <CountUp to={partners.length} />, l: "Partner universities" },
              { v: <CountUp to={totalProgrammes} suffix="+" />, l: "Online programmes" },
              { v: <CountUp to={new Set(partners.flatMap((p) => p.categories)).size} />, l: "Education streams covered" },
              { v: "24×7", l: "Counselling & support" },
            ].map((s, i) => (
              <div key={s.l} data-reveal="zoom" style={delay(i)} className="flex flex-col items-center text-center">
                <dt className="order-2 mt-2 text-sm text-slate-300">{s.l}</dt>
                <dd className="font-display text-5xl font-bold text-gold">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 7. Recognition: government jobs + WES */}
      <section id="recognition" className="section relative isolate scroll-mt-28 bg-navy">
        <div className="bg-dots absolute inset-0 -z-10" aria-hidden />
        <div className="container-x">
          <div data-reveal>
            <SectionHeading light eyebrow="Recognition" title="A degree that works in India and abroad" />
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {[
              {
                img: "1600880292203-757bb62b4baf",
                alt: "Professionals celebrating in an office",
                Icon: Landmark,
                iconCls: "bg-gold text-navy",
                title: "Valid for government jobs & higher studies",
                text: "Under the UGC Online Programmes Regulations, 2020, online degrees from recognised, UGC-entitled universities are equivalent to regular degrees.",
                points: ["Government jobs (central & state)", "Competitive exams", "Private jobs & promotions", "Higher studies (PG, PhD)"],
                note: "We help you confirm your programme is on the UGC-DEB entitled list before admission.",
                dir: "left",
              },
              {
                img: "1584697964358-3e14ca57658b",
                alt: "Student studying in a library",
                Icon: Globe,
                iconCls: "bg-royal text-white",
                logo: "/logos/wes.svg",
                title: "WES evaluation support for going abroad",
                text: "World Education Services (WES) evaluates Indian degrees for study, work and immigration in the USA and Canada. We guide you through the process.",
                points: ["Choosing a suitable programme", "Requesting official transcripts", "Preparing your WES application", "Next steps after evaluation"],
                note: "WES evaluates every application individually; the result is decided by WES.",
                dir: "right",
              },
            ].map((c) => (
              <article key={c.title} data-reveal={c.dir} className="overflow-hidden rounded-3xl border border-white/10 bg-white/5">
                <div className="relative aspect-[16/7]">
                  <Image src={imageUrl(c.img)} alt={c.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                  <div className="absolute inset-0 bg-linear-to-t from-navy to-navy/10" aria-hidden />
                  {"logo" in c && c.logo ? (
                    <span className="absolute bottom-5 left-8 grid h-16 w-24 place-items-center rounded-2xl bg-white p-2.5 shadow-lg sm:left-10">
                      {/* eslint-disable-next-line @next/next/no-img-element -- official WES logo (authorised use) */}
                      <img src={c.logo} alt="World Education Services (WES) logo" className="h-full w-auto" />
                    </span>
                  ) : (
                    <span className={`absolute bottom-5 left-8 grid size-14 place-items-center rounded-2xl sm:left-10 ${c.iconCls}`}><c.Icon className="size-7" aria-hidden /></span>
                  )}
                </div>
                <div className="p-8 pt-2 sm:p-10 sm:pt-2">
                  <h3 className="mt-6 font-display text-2xl font-bold text-white sm:text-3xl">{c.title}</h3>
                  <p className="mt-4 text-slate-300">{c.text}</p>
                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {c.points.map((t) => (
                      <li key={t} className="flex items-center gap-2.5 text-white"><CheckCircle2 className="size-5 shrink-0 text-gold" aria-hidden /> {t}</li>
                    ))}
                  </ul>
                  <p className="mt-6 text-xs text-slate-400">{c.note}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Counsellor call-to-action */}
      <section className="section relative isolate overflow-hidden bg-tint-warm pb-0">
        <Aurora flip />
        <div className="container-x">
          <div data-reveal="zoom" className="grid overflow-hidden rounded-3xl bg-gold lg:grid-cols-[1fr_1.3fr]">
            <div className="relative min-h-64">
              <Image src={imageUrl("1573497019940-1c28c88b4f3e")} alt="Smiling admission counsellor" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover object-[center_28%]" />
            </div>
            <div className="p-8 sm:p-12">
              <p className="eyebrow text-navy"><span className="h-px w-6 bg-navy" aria-hidden /> Talk to an expert</p>
              <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">Take the first step with advice from our counsellor</h2>
              <p className="mt-4 text-navy/80">Not sure which university or programme is right for you? Get free, personalised guidance on eligibility, fees and recognition.</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a href="#enquiry" className="btn bg-navy px-6 text-base text-white hover:bg-navy-700">Request a Call Back <ArrowRight className="size-5" aria-hidden /></a>
                <a href={site.contact.phoneHref} className="btn border border-navy/30 px-6 text-base text-navy hover:bg-navy/10"><Phone className="size-5" aria-hidden /> {site.contact.phone}</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Did you know? */}
      <section className="section relative isolate overflow-hidden bg-tint-warm">
        <ParticlesBg />
        <div className="container-x">
          <div data-reveal>
            <SectionHeading eyebrow="Did you know?" title="Facts about online degrees" />
          </div>
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              { img: "1523240795612-9a054b0db644", Icon: Landmark, title: "Same value as a regular degree", text: "UGC regulations treat online degrees from entitled universities as equivalent to regular degrees." },
              { img: "1434030216411-0b793f4b4173", Icon: CalendarCheck, title: "No leave needed for exams", text: "Exams for the programmes we offer are held on Saturdays and Sundays." },
              { img: "1501504905252-473c47e087f8", Icon: IndianRupee, title: "Flexible fee payment", text: "Pay per semester, annually or as a lump sum — with early bird discounts at some universities." },
            ].map((f, i) => (
              <li key={f.title} data-reveal style={delay(i, 120)} className="group relative isolate min-h-80 overflow-hidden rounded-3xl bg-navy p-8 text-white">
                <Image src={imageUrl(f.img)} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="-z-20 object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 -z-10 bg-linear-to-t from-navy via-navy/80 to-navy/30" aria-hidden />
                <span className="grid size-12 place-items-center rounded-2xl bg-gold text-navy"><f.Icon className="size-6" aria-hidden /></span>
                <h3 className="mt-5 font-display text-2xl font-bold text-white">{f.title}</h3>
                <p className="mt-2 text-slate-300">{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 10. Career assistance */}
      <section className="section relative isolate overflow-hidden bg-tint">
        <Aurora />
        <ParticlesBg />
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <div>
            <div data-reveal>
              <SectionHeading align="left" eyebrow="Job assistance" title="Career support that continues after your degree" text="We help you turn your online degree into a better job, promotion or career switch." />
            </div>
            <ul className="mt-8 grid gap-4">
              {careerSupport.map((c, i) => (
                <li key={c.title} data-reveal="left" style={delay(i, 80)} className="flex gap-4 rounded-2xl p-3 transition-colors hover:bg-surface">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gold-50 text-gold-600"><c.Icon className="size-6" aria-hidden /></span>
                  <div>
                    <h3 className="font-semibold text-navy">{c.title}</h3>
                    <p className="mt-0.5 text-sm text-muted">{c.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal="right" className="relative">
            <div className="relative aspect-[4/4.4] overflow-hidden rounded-3xl">
              <Image src={imageUrl("1531482615713-2afd69097998")} alt="Young professionals working together on laptops" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            </div>
            <div className="animate-float absolute -bottom-6 left-6 flex items-center gap-3 rounded-2xl bg-white px-5 py-4 shadow-[var(--shadow-lift)]">
              <span className="grid size-11 place-items-center rounded-xl bg-green-50 text-success"><Handshake className="size-6" aria-hidden /></span>
              <span className="text-sm"><span className="block font-semibold text-navy">Job-ready support</span><span className="text-muted">Resume · Interviews · Openings</span></span>
            </div>
          </div>
        </div>
      </section>

      {/* 11. Learning experience */}
      <section id="how-it-works" className="section relative isolate scroll-mt-28 overflow-hidden bg-tint-warm">
        <Aurora flip />
        <ParticlesBg />
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div data-reveal="left"><LearningMockup /></div>
          <div>
            <div data-reveal>
              <SectionHeading align="left" eyebrow="Learning experience" title="How online study works" text="Study at your own pace, around your job and family." />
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

      {/* 12. 24x7 support */}
      <section className="section relative isolate overflow-hidden bg-navy">
        <Image src={imageUrl("1556761175-b413da4baf72")} alt="" fill sizes="100vw" className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-navy via-navy/85 to-navy/60" aria-hidden />
        <div className="container-x grid items-center gap-12 lg:grid-cols-[1fr_1.5fr]">
          <div data-reveal="left">
            <span className="grid size-16 place-items-center rounded-2xl bg-gold text-navy"><Headphones className="size-8" aria-hidden /></span>
            <h2 className="mt-6 font-display text-3xl font-bold text-white sm:text-4xl">24×7 student support for a smooth experience</h2>
            <p className="mt-4 text-lg text-slate-300">From your first question to your final exam, our team is just a call or message away — day or night.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={site.contact.phoneHref} className="btn-gold px-6"><Phone className="size-4" aria-hidden /> Call Now</a>
              <a href={`https://wa.me/${site.contact.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer" className="btn-ghost-light px-6"><MessageCircle className="size-4" aria-hidden /> WhatsApp Us</a>
            </div>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {supportFeatures.map((f, i) => (
              <li key={f.title} data-reveal style={delay(i % 3, 90)} className="group relative overflow-hidden rounded-xl border border-white/15 bg-white/10 backdrop-blur-md transition-colors hover:bg-white/20">
                <div className="relative h-20 overflow-hidden">
                  <Image src={imageUrl(f.img)} alt="" fill sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-linear-to-t from-navy/80 via-navy/20 to-transparent" aria-hidden />
                </div>
                <span className="absolute left-4 top-[62px] grid size-9 place-items-center rounded-lg bg-gold text-navy shadow-lg ring-[3px] ring-navy/60">
                  <f.Icon className="size-4" aria-hidden />
                </span>
                <div className="p-4 pt-7">
                  <h3 className="text-sm font-semibold text-white">{f.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">{f.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 13. Why study online */}
      <section className="section relative isolate overflow-hidden bg-tint">
        <Aurora />
        <ParticlesBg />
        <div className="container-x">
          <div data-reveal>
            <SectionHeading eyebrow="Why study online?" title="Grow your career without pausing your life" />
          </div>
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {whyOnline.map((w, i) => (
              <li key={w.title} data-reveal style={delay(i, 120)} className="group relative isolate min-h-80 overflow-hidden rounded-3xl">
                <Image src={imageUrl(w.image)} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="-z-10 object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 -z-10 bg-linear-to-t from-navy via-navy/50 to-transparent" aria-hidden />
                <div className="flex h-full flex-col justify-end p-7">
                  <span className="grid size-12 place-items-center rounded-2xl bg-gold text-navy"><w.Icon className="size-6" aria-hidden /></span>
                  <h3 className="mt-4 font-display text-2xl font-bold text-white">{w.title}</h3>
                  <p className="mt-1 text-slate-200">{w.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 14. Admission process */}
      <section className="section relative isolate overflow-hidden bg-tint-warm">
        <Aurora flip />
        <ParticlesBg />
        <div className="container-x">
          <div data-reveal>
            <SectionHeading eyebrow="Admission process" title="Start your online degree in 4 easy steps" />
          </div>
          <ol className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
            <span className="absolute left-[12.5%] right-[12.5%] top-8 hidden border-t-2 border-dashed border-gold/60 md:block" aria-hidden />
            {admissionSteps.map((s, i) => {
              const Icon = [MessagesSquare, Sparkles, FileText, GraduationCap][i];
              return (
                <li key={s.title} data-reveal style={delay(i, 130)} className="relative text-center">
                  <span className="relative mx-auto grid size-16 place-items-center rounded-full bg-navy text-gold ring-8 ring-[#eef3ff]">
                    <Icon className="size-7" aria-hidden />
                    <span className="absolute -right-1 -top-1 grid size-6 place-items-center rounded-full bg-gold text-xs font-bold text-navy">{i + 1}</span>
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-navy">{s.title}</h3>
                  <p className="mx-auto mt-2 max-w-60 text-sm text-muted">{s.text}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* 15. Testimonials (sample) */}
      <section className="section relative isolate overflow-hidden bg-tint">
        <Aurora />
        <ParticlesBg />
        <div className="container-x">
          <div data-reveal>
            <SectionHeading eyebrow="Student stories" title="What our students say" />
          </div>
          <p className="mt-3 text-center text-xs text-muted">Sample testimonials — to be replaced with genuine student feedback.</p>
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <li key={t.name} data-reveal style={delay(i, 120)} className="card relative flex flex-col p-7">
                <Quote className="absolute right-6 top-6 size-12 text-gold/25" aria-hidden />
                <blockquote className="flex-1 pr-12 text-ink">“{t.quote}”</blockquote>
                <div className="mt-6 flex items-center gap-3 border-t border-line pt-5">
                  <span className="grid size-11 place-items-center rounded-full bg-navy font-semibold text-gold" aria-hidden>{t.name[0]}</span>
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

      {/* 16. FAQ */}
      <section className="section relative isolate overflow-hidden bg-tint-warm">
        <Aurora flip />
        <ParticlesBg />
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div data-reveal="left">
            <SectionHeading align="left" eyebrow="FAQ" title="Questions about online degrees" text="Still unsure? Our advisors are available 24×7 to help." />
            <div className="relative mt-8 hidden aspect-[4/3] overflow-hidden rounded-3xl lg:block">
              <Image src={imageUrl("1513258496099-48168024aec0")} alt="Student studying with a laptop and notes" fill sizes="35vw" className="object-cover" />
            </div>
            <a href="#enquiry" className="btn-primary mt-8">Ask an advisor <ArrowRight className="size-4" aria-hidden /></a>
          </div>
          <div data-reveal="right"><FaqList items={homeFaqs} /></div>
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section relative isolate overflow-hidden bg-tint">
        <Aurora />
        <div className="container-x">
          <div data-reveal="zoom" className="relative isolate overflow-hidden rounded-3xl bg-navy px-6 py-16 text-center sm:px-12 sm:py-20">
            <Image src={imageUrl("1543269865-cbf427effbad")} alt="" fill sizes="100vw" className="-z-20 object-cover opacity-30" />
            <div className="absolute inset-0 -z-10 bg-navy/70" aria-hidden />
            <ul className="mx-auto mb-8 flex flex-wrap justify-center gap-2.5">
              {partners.map((u) => <li key={u.slug}><CollegeLogo college={u} /></li>)}
            </ul>
            <h2 className="mx-auto max-w-2xl font-display text-3xl font-bold text-white sm:text-4xl">Your degree. Your schedule. Your future.</h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-slate-300">Talk to a {site.name} advisor today — free guidance on the right online degree, university and fees for you.</p>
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
