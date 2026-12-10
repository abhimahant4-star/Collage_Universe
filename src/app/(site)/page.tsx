import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  BellRing,
  BookOpen,
  BriefcaseBusiness,
  CalendarCheck,
  CheckCircle2,
  ClipboardCheck,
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
  MessageCircle,
  MessagesSquare,
  MonitorPlay,
  Phone,
  PhoneCall,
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
import RecognitionStrip from "@/components/RecognitionStrip";
import DegreeEquivalence from "@/components/DegreeEquivalence";
import AlumniLogos from "@/components/AlumniLogos";
import DigiLockerBand from "@/components/DigiLockerBand";
import HeroSlider, { type Slide } from "@/components/home/HeroSlider";
import AdmissionBanners, { type AdmissionBanner } from "@/components/home/AdmissionBanners";
import ProgramExplorer, { type ProgramCard } from "@/components/home/ProgramExplorer";
import { CollegeLogo, FaqList, SectionHeading } from "@/components/ui";
import { benefitIcons } from "@/components/icons";
import { colleges, imageUrl } from "@/data/colleges";
import { cardImage, courseImage, heroPhoto } from "@/data/images";
import { programmes } from "@/data/programmes";
import { photosFor } from "@/data/photoPlan";

const HOME = photosFor("home");
import { admissionSteps, benefits, homeFaqs, studyFlow } from "@/data/content";
import StudentReviews from "@/components/StudentReviews";
import { site } from "@/data/site";
import { inr } from "@/lib/format";

const partners = colleges.filter((c) => !c.sample);

/* ── Programme cards: every course offered by a partner university ───────── */
const ORDER = ["mba", "mca", "msc-data-science", "mcom", "ma-english", "ma-jmc", "bba", "bca", "bcom", "ba", "ba-jmc", "dba", "dca"];

const programs: ProgramCard[] = programmes
  .flatMap((pg): ProgramCard[] => {
    const offers = pg.courseIds.flatMap((id) => partners.flatMap((u) => u.courses.filter((c) => c.id === id).map((c) => ({ u, c }))));
    if (!offers.length) return [];
    const sem = offers.map((o) => o.c.fees?.semester).filter((n): n is number => !!n);
    const ebd = offers
      .map((o) => (o.c.fees?.ebd?.total && o.c.fees.total ? Math.round((1 - o.c.fees.ebd.total / o.c.fees.total) * 100) : 0))
      .filter(Boolean);
    const c = (offers.find((o) => o.c.id === pg.courseIds[0]) ?? offers[0]).c;
    return [{
      id: pg.slug,
      href: offers.some((o) => o.u.slug === "cu-online") ? `/universities/cu-online/programmes/${pg.slug}` : `/universities/${offers[0].u.slug}#courses`,
      short: c.short,
      name: c.name,
      variant: pg.variants?.[1].label,
      level: c.level,
      duration: c.duration,
      image: imageUrl(HOME.list("programmeCards")[programmes.indexOf(pg)]),
      fromFee: sem.length ? inr(Math.min(...sem)) : undefined,
      ebdPct: ebd.length ? Math.max(...ebd) : undefined,
      universities: Array.from(new Map(offers.map((o) => [o.u.slug, { slug: o.u.slug, name: o.u.shortName, logo: o.u.logo }])).values()),
    }];
  })
  .sort((a, b) => (ORDER.indexOf(a.id) + 1 || 99) - (ORDER.indexOf(b.id) + 1 || 99));


const slides: Slide[] = [
  {
    image: heroPhoto("1790339613413-4908b5e9faff"),
    position: "65% 30%",
    eyebrow: "Admissions open · Online UG, PG & diploma",
    title: "Earn a UGC-entitled online degree",
    highlight: "from top universities.",
    text: `Compare ${partners.map((p) => p.shortName).join(", ").replace(/, ([^,]*)$/, " and $1")} — with free, honest counselling from ${site.name}.`,
    points: ["Valid for government jobs", "WES evaluation support", "Exams on Saturday & Sunday", "24×7 student support"],
    cta: { label: "Explore Programmes", href: "#programmes" },
  },
  {
    image: heroPhoto("1635246500840-4e3358bcd50d"),
    position: "60% 50%",
    eyebrow: "Recognised like a regular degree",
    title: "Valid for government jobs",
    highlight: "& higher studies.",
    text: "Under the UGC Online Programmes Regulations, 2020, online degrees from entitled universities are equivalent to regular degrees.",
    points: ["Central & state government jobs", "Competitive exams", "Private sector promotions", "PG & PhD admissions"],
    cta: { label: "Know More", href: "#recognition" },
  },
  {
    image: heroPhoto("1675664535418-959dd68004fd"),
    position: "62% 40%",
    eyebrow: "Learn while you earn",
    title: "Study online,",
    highlight: "weekend exams.",
    text: "Attend classes online, submit assignments from home and take exams on Saturdays and Sundays — without leaving your job.",
    points: ["Online classes", "Assignments & tasks online", "Exams on weekends", "Degree on DigiLocker"],
    cta: { label: "How It Works", href: "#how-it-works" },
  },
  {
    image: heroPhoto("1577962917302-cd874c4e31d2"),
    position: "60% 40%",
    eyebrow: "Beyond admission",
    title: "Job assistance &",
    highlight: "24×7 support.",
    text: "Resume building, interview preparation and job guidance after your degree — and a support team that answers day or night.",
    points: ["Resume & interview help", "Job opportunity guidance", "Call, WhatsApp & email support", "Admission tracking updates"],
    cta: { label: "Get Free Counselling", href: "#enquiry" },
  },
];

const admissionBanners: AdmissionBanner[] = partners.map((u) => ({
  slug: u.slug,
  name: u.shortName,
  logo: u.logo,
  logoTag: u.logoTag,
  brandColor: u.brandColor,
  images: u.campus.length ? u.campus.map((c) => c.src) : [u.image],
  title: `Admissions open at ${u.shortName}`,
  points: [
    ...(u.recognition ? [u.recognition] : ["UGC-entitled online degrees"]),
    u.hasFees ? `Fees from ${inr(u.minSemesterFee!)} / semester` : "Fees on request",
    ...(u.slug === "cu-online" ? ["Up to 25% assured scholarship", "Harvard ManageMentor modules"] : []),
    `${u.courses.length} online programmes`,
    "Free admission counselling",
  ].slice(0, 4),
  href: `/universities/${u.slug}`,
}));

const careerSupport = [
  { Icon: FileText, title: "Resume building", text: "Create a professional resume that highlights your new degree." },
  { Icon: MessagesSquare, title: "Interview preparation", text: "Practice common interview questions with guidance." },
  { Icon: BriefcaseBusiness, title: "Job opportunity guidance", text: "Get pointers to openings that match your profile." },
  { Icon: Linkedin, title: "LinkedIn profile help", text: "Present your skills and degree the right way online." },
  { Icon: TrendingUp, title: "Career counselling", text: "Plan your next step — promotion, switch or higher study." },
];

const supportFeatures = [
  { img: HOME.list("support")[0], Icon: Clock, title: "Help at any hour", text: "Questions about courses, fees or deadlines answered 24×7." },
  { img: HOME.list("support")[1], Icon: PhoneCall, title: "Call & WhatsApp support", text: "Call or message a counsellor any time for quick, personal help." },
  { img: HOME.list("support")[2], Icon: MonitorPlay, title: "LMS support", text: "Help with the Learning Management System — lectures, e-books and assignments." },
  { img: HOME.list("support")[3], Icon: ClipboardCheck, title: "Exam support", text: "Guidance on exam dates, admit cards, online exams and results." },
  { img: HOME.list("support")[4], Icon: BellRing, title: "Admission updates", text: "Stay informed about your application status." },
  { img: HOME.list("support")[5], Icon: IndianRupee, title: "Fee & document help", text: "Guidance on payment options and paperwork." },
];

const ugcBenefits = [
  { img: HOME.list("ugcBenefits")[0], Icon: GraduationCap, title: "Equal to a regular degree", text: "UGC treats online degrees from entitled universities as equivalent to on-campus degrees." },
  { img: HOME.list("ugcBenefits")[1], Icon: Landmark, title: "Valid for government jobs", text: "Apply for central and state government jobs with your UGC-entitled online degree." },
  { img: HOME.list("ugcBenefits")[2], Icon: FileText, title: "Eligible for competitive exams", text: "Sit for UPSC, SSC, banking, state PSC and other exams that need a recognised degree." },
  { img: HOME.list("ugcBenefits")[3], Icon: BookOpen, title: "Higher studies & PhD", text: "Use your degree for admission to PG programmes, M.Phil and PhD in India." },
  { img: HOME.list("ugcBenefits")[4], Icon: Globe, title: "Recognised abroad", text: "Get your degree evaluated by WES for study, work or immigration in the USA & Canada." },
  { img: HOME.list("ugcBenefits")[5], Icon: TrendingUp, title: "Promotions & private jobs", text: "Employers accept UGC-entitled degrees for hiring, increments and promotions." },
];

const whyOnline = [
  { image: HOME.list("whyOnline")[0], Icon: BriefcaseBusiness, title: "Work and study together", text: "Keep your job and income while earning your degree." },
  { image: HOME.list("whyOnline")[1], Icon: TrendingUp, title: "Better career growth", text: "Qualify for promotions, higher pay and government jobs." },
  { image: HOME.list("whyOnline")[2], Icon: Lightbulb, title: "Learn job-ready skills", text: "Industry-relevant programmes you can apply at work right away." },
];

const delay = (i: number, step = 90) => ({ "--reveal-delay": `${i * step}ms` }) as React.CSSProperties;

export default function HomePage() {
  const totalProgrammes = new Set(partners.flatMap((u) => u.courses.map((c) => c.id))).size;

  return (
    <>
      {/* 1. Full-width image slider */}
      <HeroSlider
        slides={slides}
        trust={
          <div className="mt-10 flex flex-col gap-3 border-t border-white/15 pt-6 lg:flex-row lg:items-center lg:gap-5">
            <div className="flex shrink-0 items-center gap-3">
              <span className="inline-flex h-12 shrink-0 items-center gap-2 rounded-xl bg-white px-3 shadow-sm ring-1 ring-line">
                {/* eslint-disable-next-line @next/next/no-img-element -- UGC logo */}
                <img src="/logos/ugc.png" alt="University Grants Commission (UGC) logo" className="h-8 w-auto shrink-0 object-contain" />
                <span className="whitespace-nowrap text-sm font-bold leading-tight text-navy">UGC<br />Entitled</span>
              </span>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-300">Our UGC-entitled<br className="hidden lg:block" /> partner universities</p>
            </div>
            <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:flex lg:flex-wrap">
              {partners.map((u) => (
                <li key={u.slug} className="min-w-0 [&>a>span]:w-full [&>a>span]:justify-center lg:[&>a>span]:w-auto">
                  <Link href={`/universities/${u.slug}`} aria-label={u.name} className="block transition-transform hover:-translate-y-0.5">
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
          <dl data-reveal className="card grid grid-cols-2 gap-x-3 gap-y-6 p-4 shadow-[var(--shadow-lift)] min-[380px]:p-6 sm:p-8 lg:grid-cols-4 lg:divide-x lg:divide-line">
            {[
              { Icon: University, value: <CountUp to={site.partnerUniversities} />, label: "Partner universities" },
              { Icon: GraduationCap, value: <CountUp to={totalProgrammes} suffix="+" />, label: "Online programmes" },
              { Icon: CalendarCheck, value: "Sat–Sun", label: "Weekend exams" },
              { Icon: Headphones, value: "24×7", label: "Student support" },
            ].map(({ Icon, value, label }) => (
              <div key={label} className="flex min-w-0 items-center gap-2.5 min-[380px]:gap-3 sm:gap-4 lg:justify-center lg:px-4">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-gold-50 text-gold-600 min-[380px]:size-10 sm:size-12 sm:rounded-2xl">
                  <Icon className="size-6" aria-hidden />
                </span>
                <div className="flex flex-col">
                  <dt className="order-2 text-xs text-muted sm:text-sm">{label}</dt>
                  <dd className="whitespace-nowrap font-display text-lg font-bold text-navy min-[380px]:text-xl sm:text-3xl">{value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 2b. Admission banners */}
      <section aria-label="Admissions open" className="bg-[#eef3ff] pt-12 sm:pt-14">
        <div className="container-x" data-reveal>
          <AdmissionBanners banners={admissionBanners} />
        </div>
      </section>

      {/* Recognition: UGC, NAAC, WES, UG & PG */}
      <RecognitionStrip photos={HOME.list("recognition")} />

      {/* UGC degree equivalence notice */}
      <DegreeEquivalence />

      {/* 3. Partner universities with logos */}
      <section id="universities" className="section relative isolate scroll-mt-28 overflow-hidden bg-tint">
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
                  <Link href={`/universities/${u.slug}`} className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-royal hover:underline">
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
        <Image src={imageUrl(HOME.one("counsellingBg"))} alt="" fill sizes="100vw" className="-z-20 object-cover opacity-25" />
        <div className="absolute inset-0 -z-10 bg-linear-to-br from-navy via-navy/90 to-royal/40" aria-hidden />
        <ParticlesBg variant="dark" />
        <div className="container-x grid items-center gap-12 lg:grid-cols-[1fr_1.05fr]">
          <div data-reveal="left">
            <p className="eyebrow text-gold"><span className="h-px w-6 bg-gold" aria-hidden /> Free career counselling</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-5xl">Not sure which online degree is right for you?</h2>
            <p className="mt-5 text-lg text-slate-300">Share a few details and a {site.name} counsellor will call you back — free, with honest advice and no pressure.</p>
            <ul className="mt-8 grid gap-3">
              {[
                { img: HOME.list("counsellingTiles")[0], Icon: Headphones, t: "Talk to our counsellor", d: "One-to-one guidance on the right programme and university for you." },
                { img: HOME.list("counsellingTiles")[1], Icon: IndianRupee, t: "Compare fees & universities", d: "Side-by-side fees, payment options and early bird discounts." },
                { img: HOME.list("counsellingTiles")[2], Icon: Landmark, t: "Check government-job validity", d: "We help you confirm UGC entitlement before you enrol." },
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
            <AdmissionEnquiryForm title="Sign up for free career counselling" subtitle="Tell us what you want to study — an expert counsellor will call you back." />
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
                  {b.icon === "digilocker" ? (
                    <div className="relative grid h-40 place-items-center overflow-hidden bg-linear-to-br from-royal-50 via-white to-gold-50">
                      {/* eslint-disable-next-line @next/next/no-img-element -- official DigiLocker logo */}
                      <img src="/logos/digilocker.svg" alt="DigiLocker logo" className="h-16 w-auto transition-transform duration-700 group-hover:scale-110" />
                    </div>
                  ) : (
                  <div className="relative h-40 overflow-hidden">
                    <Image src={imageUrl(HOME.list("benefits")[i])} alt="" fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-linear-to-t from-navy/70 to-transparent" aria-hidden />
                  </div>
                  )}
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
        <Image src={imageUrl(HOME.one("statsBand"))} alt="" fill sizes="100vw" className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-navy/88" aria-hidden />
        <div className="container-x">
          <p data-reveal className="text-center font-display text-3xl font-bold text-white sm:text-4xl">{site.name}: your partner in online education</p>
          <dl className="mt-12 grid grid-cols-2 gap-8 lg:grid-cols-4">
            {[
              { v: <CountUp to={site.partnerUniversities} />, l: "Partner universities" },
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

      {/* Benefits of a UGC-entitled degree */}
      <section id="ugc-benefits" className="section relative isolate scroll-mt-28 overflow-hidden bg-tint-warm">
        <Aurora flip />
        <ParticlesBg />
        <div className="container-x">
          <div data-reveal className="flex flex-col items-center text-center">
            <span className="mb-5 grid h-20 w-20 place-items-center rounded-2xl bg-white p-2 shadow-[var(--shadow-lift)] ring-1 ring-line">
              {/* eslint-disable-next-line @next/next/no-img-element -- UGC logo */}
              <img src="/logos/ugc.png" alt="University Grants Commission (UGC) logo" className="h-full w-auto object-contain" />
            </span>
            <SectionHeading eyebrow="Benefits of UGC" title="Why a UGC-entitled online degree matters" text="Under the UGC (Open and Distance Learning Programmes and Online Programmes) Regulations, 2020, your online degree carries the same value as a regular degree." />
          </div>
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ugcBenefits.map((b, i) => (
              <li key={b.title} data-reveal style={delay(i % 3, 100)} className="card card-hover group relative overflow-hidden">
                <div className="relative h-44 overflow-hidden">
                  <Image src={imageUrl(b.img)} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-linear-to-t from-navy/80 via-navy/20 to-transparent" aria-hidden />
                  <span className="absolute right-4 top-4 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold text-navy shadow">UGC benefit {i + 1}</span>
                  <h3 className="absolute bottom-4 left-5 right-5 font-display text-xl font-bold text-white">{b.title}</h3>
                </div>
                <div className="flex gap-4 p-5">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gold text-navy shadow"><b.Icon className="size-5" aria-hidden /></span>
                  <p className="text-sm text-muted">{b.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <p data-reveal className="mt-8 text-center text-xs text-muted">Benefits apply to programmes on the UGC-DEB entitled list — our counsellors help you confirm this before admission.</p>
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
                img: HOME.list("recognitionPanels")[0],
                alt: "Professional working at her desk",
                Icon: Landmark,
                iconCls: "bg-gold text-navy",
                title: "Valid for government jobs & higher studies",
                text: "Under the UGC Online Programmes Regulations, 2020, online degrees from recognised, UGC-entitled universities are equivalent to regular degrees.",
                points: ["Government jobs (central & state)", "Competitive exams", "Private jobs & promotions", "Higher studies (PG, PhD)"],
                note: "We help you confirm your programme is on the UGC-DEB entitled list before admission.",
                dir: "left",
              },
              {
                img: HOME.list("recognitionPanels")[1],
                alt: "Student studying online with a laptop",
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
              <Image src={imageUrl(HOME.one("counsellor"))} alt="Admission counsellor at her desk" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover object-[center_28%]" />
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

      {/* DigiLocker */}
      <DigiLockerBand bg={HOME.one("digilockerBg")} />

      {/* 9. Did you know? */}
      <section className="section relative isolate overflow-hidden bg-tint-warm">
        <ParticlesBg />
        <div className="container-x">
          <div data-reveal>
            <SectionHeading eyebrow="Did you know?" title="Facts about online degrees" />
          </div>
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              { img: HOME.list("didYouKnow")[0], Icon: Landmark, title: "Same value as a regular degree", text: "UGC regulations treat online degrees from entitled universities as equivalent to regular degrees." },
              { img: HOME.list("didYouKnow")[1], Icon: CalendarCheck, title: "No leave needed for exams", text: "Exams for the programmes we offer are held on Saturdays and Sundays." },
              { img: HOME.list("didYouKnow")[2], Icon: IndianRupee, title: "Flexible fee payment", text: "Pay per semester, annually or as a lump sum — with early bird discounts at some universities." },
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
              <Image src={imageUrl(HOME.one("career"))} alt="Young professional working on a laptop" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            </div>
            <div className="animate-float absolute -bottom-6 left-6 flex items-center gap-3 rounded-2xl bg-white px-5 py-4 shadow-[var(--shadow-lift)]">
              <span className="grid size-11 place-items-center rounded-xl bg-green-50 text-success"><Handshake className="size-6" aria-hidden /></span>
              <span className="text-sm"><span className="block font-semibold text-navy">Job-ready support</span><span className="text-muted">Resume · Interviews · Openings</span></span>
            </div>
          </div>
        </div>
      </section>

      {/* Our alumni work at */}
      <AlumniLogos />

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
        <Image src={imageUrl(HOME.one("supportBg"))} alt="" fill sizes="100vw" className="-z-20 object-cover" />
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

      {/* 15. Student reviews (highlighted) */}
      <StudentReviews bg={HOME.one("reviewsBg")} headers={HOME.list("reviewHeaders")} />

      {/* 16. FAQ */}
      <section className="section relative isolate overflow-hidden bg-tint-warm">
        <Aurora flip />
        <ParticlesBg />
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div data-reveal="left">
            <SectionHeading align="left" eyebrow="FAQ" title="Questions about online degrees" text="Still unsure? Our counsellors are available 24×7 to help." />
            <div className="relative mt-8 hidden aspect-[4/3] overflow-hidden rounded-3xl lg:block">
              <Image src={imageUrl(HOME.one("faq"))} alt="Student studying with a laptop" fill sizes="35vw" className="object-cover" />
            </div>
            <a href="#enquiry" className="btn-primary mt-8">Ask a counsellor <ArrowRight className="size-4" aria-hidden /></a>
          </div>
          <div data-reveal="right"><FaqList items={homeFaqs} /></div>
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section relative isolate overflow-hidden bg-tint">
        <Aurora />
        <div className="container-x">
          <div data-reveal="zoom" className="relative isolate overflow-hidden rounded-3xl bg-navy px-6 py-16 text-center sm:px-12 sm:py-20">
            <Image src={imageUrl(HOME.one("cta"))} alt="" fill sizes="100vw" className="-z-20 object-cover opacity-30" />
            <div className="absolute inset-0 -z-10 bg-navy/70" aria-hidden />
            <ul className="mx-auto mb-8 flex flex-wrap justify-center gap-2.5">
              {partners.map((u) => <li key={u.slug}><CollegeLogo college={u} /></li>)}
            </ul>
            <h2 className="mx-auto max-w-2xl font-display text-3xl font-bold text-white sm:text-4xl">Your degree. Your schedule. Your future.</h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-slate-300">Talk to a {site.name} counsellor today — free guidance on the right online degree, university and fees for you.</p>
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
