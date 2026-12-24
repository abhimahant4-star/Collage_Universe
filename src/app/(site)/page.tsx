import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  BookOpen,
  BriefcaseBusiness,
  CalendarCheck,
  CheckCircle2,
  FileText,
  Globe,
  GraduationCap,
  Handshake,
  Headphones,
  IndianRupee,
  Landmark,
  Linkedin,
  MessageCircle,
  MessageCircleQuestion,
  MessagesSquare,
  Phone,
  Sparkles,
  TrendingUp,
  University,
} from "lucide-react";
import AdmissionEnquiryForm from "@/components/AdmissionEnquiryForm";
import Aurora from "@/components/Aurora";
import CountUp from "@/components/CountUp";
import LearningMockup from "@/components/LearningMockup";
import RecognitionStrip from "@/components/RecognitionStrip";
import DegreeEquivalence from "@/components/DegreeEquivalence";
import NumberTiles, { type NumberTile } from "@/components/NumberTiles";
import AlumniLogos from "@/components/AlumniLogos";
import DigiLockerBand from "@/components/DigiLockerBand";
import HeroSlider, { type Slide } from "@/components/home/HeroSlider";
import AdmissionBanners, { type AdmissionBanner } from "@/components/home/AdmissionBanners";
import CourseCarousel, { type CourseCard } from "@/components/CourseCarousel";
import AllProgrammes from "@/components/AllProgrammes";
import { CollegeLogo, FaqList, SectionHeading } from "@/components/ui";
import { benefitIcons } from "@/components/icons";
import { colleges, imageUrl } from "@/data/colleges";
import { heroPhoto } from "@/data/images";
import { programmes } from "@/data/programmes";
import { photosFor } from "@/data/photoPlan";

const HOME = photosFor("home");
import { admissionSteps, benefits, homeFaqs, studyFlow } from "@/data/content";
import StudentReviews from "@/components/StudentReviews";
import { creditsFor } from "@/data/cuProgrammes";
import { site } from "@/data/site";
import { inr } from "@/lib/format";

const partners = colleges.filter((c) => !c.sample);

/* ── Programme cards: every course offered by a partner university ───────── */
const ORDER = ["mba", "mba-capm-pwc", "mca", "mca-microsoft", "msc-data-science", "mcom", "ma-english", "ma-jmc", "bba", "bba-microsoft", "bca", "bca-microsoft", "bcom", "ba", "ba-jmc", "dba", "dca"];

const programs: CourseCard[] = programmes
  .flatMap((pg): CourseCard[] => {
    const offers = pg.courseIds.flatMap((id) => partners.flatMap((u) => u.courses.filter((c) => c.id === id).map((c) => ({ u, c }))));
    if (!offers.length) return [];
    const sem = offers.map((o) => o.c.fees?.semester).filter((n): n is number => !!n);
    const ebd = offers
      .map((o) => (o.c.fees?.ebd?.total && o.c.fees.total ? Math.round((1 - o.c.fees.ebd.total / o.c.fees.total) * 100) : 0))
      .filter(Boolean);
    const c = offers[0].c;
    const credits = offers.some((o) => o.u.slug === "cu-online") && creditsFor("cu-online", c.id);
    return [{
      id: pg.slug,
      href: offers.some((o) => o.u.slug === "cu-online") ? `/universities/cu-online/programmes/${pg.slug}` : `/universities/${offers[0].u.slug}#fees`,
      hrefLabel: offers.some((o) => o.u.slug === "cu-online") ? "View Program" : "View Fees",
      title: `Online ${c.short}`,
      name: c.name,
      level: c.level,
      duration: c.duration,
      credits: credits ? `${credits}${offers.length > 1 ? " (CU Online)" : ""}` : undefined,
      image: imageUrl(HOME.list("programmeCards")[programmes.indexOf(pg)]),
      fee: sem.length ? { value: `from ${inr(Math.min(...sem))}`, note: "/ semester" } : undefined,
      offer: ebd.length ? `Up to ${Math.max(...ebd)}% early bird discount` : undefined,
      universities: Array.from(new Map(offers.map((o) => [o.u.slug, { slug: o.u.slug, name: o.u.shortName, logo: o.u.logo }])).values()),
    }];
  })
  .sort((a, b) => (ORDER.indexOf(a.id) + 1 || 99) - (ORDER.indexOf(b.id) + 1 || 99));


const partner = (slug: string) => partners.find((u) => u.slug === slug)!;
const fromFee = (slug: string) => inr(partner(slug).minSemesterFee!);
const uniLogo = (slug: string) => ({ src: partner(slug).logo!, alt: `${partner(slug).name} logo` });
const UGC = { src: "/img/logos/ugc-256.webp", alt: "University Grants Commission (UGC) logo" };
const NAAC_A_PLUS = { src: "/img/logos/naac-grade-a-plus-384.webp", alt: "NAAC Grade A+" };
const NIRF = { src: "/img/logos/nirf-256.webp", alt: "NIRF logo" };

/* One message per slide. Rankings: CU from onlinecu.in (QS Asia 2027, NIRF 2025); the rest from the university data. */
const slides: Slide[] = [
  {
    image: heroPhoto("1790339613413-4908b5e9faff"),
    position: "65% 30%",
    accent: "#b91c1c",
    tint: "#fdf3ee",
    logos: [UGC, NAAC_A_PLUS],
    kicker: "Online UG, PG & diploma",
    title: "Admissions are open now",
    ribbon: "MBA | MCA | BBA | BCA | M.Com | M.A.",
    text: `Compare UGC-entitled universities in one place, with free counselling from ${site.name}.`,
    points: ["Up to 25% scholarship", "Exams on Saturday & Sunday", "Valid for government jobs", "No-cost EMI options"],
    big: { top: "Scholarship up to", value: "25", suffix: "%", bottom: "At CU Online" },
    cta: { label: "Explore programmes", href: "#programmes" },
  },
  {
    image: "/campus/cu-online/gate-1.webp",
    accent: "#b91c1c",
    tint: "#f1f3f8",
    logos: [uniLogo("cu-online"), NAAC_A_PLUS],
    kicker: "QS Asia University Rankings 2027",
    title: "India's No. 1 private university",
    ribbon: "Asia rank #104",
    text: "Study online with Chandigarh University, also ranked 19th among Indian universities by NIRF 2025.",
    points: [`Fees from ${fromFee("cu-online")} / semester`, "Up to 25% assured scholarship", "Harvard-certified modules", "300+ hiring partners"],
    big: { top: "India's No.", value: "1", bottom: "Private university" },
    cta: { label: "View CU Online", href: "/universities/cu-online" },
    note: "Rankings as published by CU Online.",
  },
  {
    image: "/campus/lpu-online/1.webp",
    accent: "#b4390b",
    tint: "#fff4ea",
    logos: [uniLogo("lpu-online"), NIRF],
    kicker: "Lovely Professional University",
    title: "Among India's top-ranked universities",
    ribbon: "NAAC A++, the highest grade",
    text: "UGC Category-1 university with AICTE-approved online MBA and MCA programmes.",
    points: [`Fees from ${fromFee("lpu-online")} / semester`, "NAAC score 3.68 out of 4", "Take exams from home", `${partner("lpu-online").courses.length} online programmes`],
    big: { top: "NIRF rank", value: "31", bottom: "Among Indian universities" },
    cta: { label: "View LPU Online", href: "/universities/lpu-online" },
  },
  {
    image: "/campus/guru-kashi-university/aerial-hq.webp",
    position: "35% 50%",
    accent: "#1e3a6e",
    tint: "#eef4fb",
    logos: [uniLogo("guru-kashi-university"), UGC],
    kicker: "Guru Kashi University Online",
    title: "A quality degree on a small budget",
    ribbon: `Online BA from ${fromFee("guru-kashi-university")} / semester`,
    text: "Online degrees and diplomas from a university with a 100-acre campus in Talwandi Sabo, Punjab.",
    points: ["Proctored online exams", "UGC-entitled degrees", "One-year diplomas", `${partner("guru-kashi-university").courses.length} online programmes`],
    big: { top: "NAAC grade", value: "A++", bottom: "Highest NAAC grade" },
    cta: { label: "View GKU Online", href: "/universities/guru-kashi-university" },
  },
  {
    image: "/campus/dbu-online/1.webp",
    cropCorner: true,
    accent: "#1d4f91",
    tint: "#eef5fc",
    logos: [uniLogo("dbu-online"), NAAC_A_PLUS],
    kicker: "Desh Bhagat University Online",
    title: "Start now, pay in easy steps",
    ribbon: "No-cost EMI available",
    text: "Book your seat for ₹10,000, then pay by semester, by year or in instalments.",
    points: ["NAAC A+ accredited", "UGC-entitled degrees", `${partner("dbu-online").courses.length} online programmes`, "Scholarships available"],
    big: { top: "Book your seat", value: "₹10K", bottom: "To start your admission" },
    cta: { label: "View DBU Online", href: "/universities/dbu-online" },
  },
  {
    image: heroPhoto("1635246500840-4e3358bcd50d"),
    position: "60% 50%",
    accent: "#8a4b08",
    tint: "#fdf6e7",
    logos: [UGC, { src: "/logos/digilocker.svg", alt: "DigiLocker logo" }, { src: "/logos/wes.svg", alt: "WES logo" }],
    kicker: "UGC Regulations, 2020",
    title: "Online degree = regular degree",
    ribbon: "Valid for government jobs & higher studies",
    text: "A degree from a UGC-entitled university carries the same value as an on-campus degree.",
    points: ["UPSC, SSC & banking exams", "PG and PhD admissions", "WES support for USA & Canada", "Degree on DigiLocker"],
    big: { top: "Entitled by", value: "UGC", bottom: "Equal to a regular degree" },
    cta: { label: "See the benefits", href: "#recognition" },
  },
];

const bannerBig = (u: (typeof partners)[number]) =>
  u.hasFees ? { top: "Fees from", value: inr(u.minSemesterFee!), bottom: "per semester" } : { top: "Choose from", value: String(u.courses.length), bottom: "online programmes" };

const BANNER_POINTS: Record<string, string[]> = {
  "cu-online": ["Up to 25% assured scholarship", "Harvard ManageMentor modules"],
  "lpu-online": ["NIRF rank 31, NAAC A++", "Take exams from home"],
  "dbu-online": ["Reserve your seat for ₹10,000", "No-cost EMI available"],
  "guru-kashi-university": ["UGC-entitled degrees", "One-year diplomas available"],
};

/** The same view in a size that stays sharp in the large banner. */
const BANNER_PHOTO_SWAP: Record<string, string> = { "/campus/guru-kashi-university/1.webp": "/campus/guru-kashi-university/aerial-hq.webp" };

/** The partner count comes from site.ts. The rest is counted from the universities listed here, so "+" is always true. */
const partnerCourses = partners.flatMap((u) => u.courses);
const partnerNumbers: NumberTile[] = [
  { Icon: University, value: site.partnerUniversities, text: "Partner universities we help students get admission in" },
  { Icon: GraduationCap, value: partnerCourses.length, suffix: "+", text: "Online programme options across our partner universities" },
  { Icon: Award, value: partnerCourses.filter((c) => c.level === "Postgraduate").length, suffix: "+", text: "Postgraduate options such as MBA, MCA, M.Com and M.A." },
  { Icon: BookOpen, value: new Set(partnerCourses.map((c) => c.id)).size, suffix: "+", text: "Different courses, from one-year diplomas to master's degrees" },
  { Icon: IndianRupee, value: inr(Math.min(...partners.flatMap((u) => u.minSemesterFee ?? []))), text: "Semester fees start from, with pay-per-semester options" },
];

const BANNER_COURSES = [["mba", "MBA"], ["mca", "MCA"], ["mcom", "M.Com"], ["msc-data-science", "M.Sc"], ["bba", "BBA"], ["bca", "BCA"], ["bcom", "B.Com"], ["ba", "B.A."]] as const;

const admissionBanners: AdmissionBanner[] = partners.map((u) => ({
  slug: u.slug,
  name: u.shortName,
  logo: u.logo,
  logoTag: u.logoTag,
  brandColor: u.brandColor,
  images: u.campus.length ? Array.from(new Set(u.campus.map((c) => BANNER_PHOTO_SWAP[c.src] ?? c.src))) : [u.image],
  title: `Admissions open at ${u.shortName}`,
  points: [
    ...(u.recognition ? [u.recognition] : ["UGC-entitled online degrees"]),
    ...(BANNER_POINTS[u.slug] ?? []),
    `${u.courses.length} online programmes`,
    "Free admission counselling",
  ].slice(0, 4),
  big: bannerBig(u),
  courses: BANNER_COURSES.filter(([id]) => u.courses.some((c) => c.id === id)).map(([, label]) => label),
  href: `/universities/${u.slug}`,
}));

const careerSupport = [
  { Icon: FileText, title: "Resume building", text: "Create a professional resume that highlights your new degree." },
  { Icon: MessagesSquare, title: "Interview preparation", text: "Practice common interview questions with guidance." },
  { Icon: BriefcaseBusiness, title: "Job opportunity guidance", text: "Get pointers to openings that match your profile." },
  { Icon: Linkedin, title: "LinkedIn profile help", text: "Present your skills and degree the right way online." },
];

const ugcBenefits = [
  { Icon: GraduationCap, title: "Equal to a regular degree", text: "UGC treats online degrees from entitled universities as equivalent to on-campus degrees." },
  { Icon: Landmark, title: "Valid for government jobs", text: "Apply for central and state government jobs with your UGC-entitled online degree." },
  { Icon: FileText, title: "Eligible for competitive exams", text: "Sit for UPSC, SSC, banking, state PSC and other exams that need a recognised degree." },
  { Icon: BookOpen, title: "Higher studies & PhD", text: "Use your degree for admission to PG programmes, M.Phil and PhD in India." },
  { Icon: Globe, title: "Recognised abroad", text: "Get your degree evaluated by WES for study, work or immigration in the USA & Canada." },
  { Icon: TrendingUp, title: "Promotions & private jobs", text: "Employers accept UGC-entitled degrees for hiring, increments and promotions." },
];

const delay = (i: number, step = 90) => ({ "--reveal-delay": `${i * step}ms` }) as React.CSSProperties;

export default function HomePage() {
  const totalProgrammes = new Set(partners.flatMap((u) => u.courses.map((c) => c.id))).size;

  return (
    <>
      {/* 1. Hero slider */}
      <HeroSlider
        slides={slides}
        form={<AdmissionEnquiryForm mini id="hero-enquiry" title="Get free career counselling" subtitle="" className="shadow-[var(--shadow-lift)]" />}
      />

      {/* Partner universities strip */}
      <section aria-label="Our partner universities" className="border-y border-line bg-white py-5">
        <div className="container-x flex flex-col items-center gap-4 lg:flex-row lg:justify-between">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.16em] text-muted lg:text-left">Our UGC-entitled partner universities</p>
          <ul className="grid w-full grid-cols-2 gap-2.5 sm:grid-cols-4 lg:flex lg:w-auto">
            {partners.map((u) => (
              <li key={u.slug} className="min-w-0 [&>a>span]:w-full [&>a>span]:justify-center lg:[&>a>span]:w-auto">
                <Link href={`/universities/${u.slug}`} aria-label={u.name} className="block transition-transform hover:-translate-y-0.5">
                  <CollegeLogo college={u} size="md" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 2. At a glance */}
      <section aria-label={`${site.name} at a glance`} className="bg-white pt-8">
        <div className="container-x">
          <dl data-reveal className="card grid grid-cols-2 gap-x-3 gap-y-6 p-4 shadow-[var(--shadow-lift)] min-[380px]:p-6 sm:p-8 lg:grid-cols-4 lg:divide-x lg:divide-line">
            {[
              { Icon: University, value: <CountUp to={site.partnerUniversities} />, label: "Partner universities" },
              { Icon: GraduationCap, value: <CountUp to={totalProgrammes} suffix="+" />, label: "Online programmes" },
              { Icon: CalendarCheck, value: "Sat–Sun", label: "Weekend exams" },
              { Icon: Headphones, value: "24×7", label: "Student support" },
            ].map(({ Icon, value, label }) => (
              <div key={label} className="flex min-w-0 items-center gap-2.5 min-[380px]:gap-3 sm:gap-4 lg:justify-center lg:px-4">
                <span className="tile-icon size-9 min-[380px]:size-10 sm:size-12">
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

      {/* 3. Find a course */}
      <section id="programmes" className="section relative isolate scroll-mt-28 overflow-hidden bg-white">
        <div className="absolute inset-x-0 bottom-80 top-0 -z-10 overflow-hidden bg-navy" aria-hidden>
          <Image src={imageUrl(HOME.one("statsBand"))} alt="" fill sizes="50vw" className="object-cover opacity-25 grayscale" />
          <div className="absolute inset-0 bg-linear-to-b from-navy via-navy/60 to-navy/80" />
        </div>
        <div className="container-x" data-reveal>
          <SectionHeading light eyebrow="Online programmes" title="Explore online degree programmes" text="Postgraduate, undergraduate and diploma programmes from our partner universities." />
        </div>
        <div className="mt-8">
          <CourseCarousel courses={programs}>
            <Link href="/universities/cu-online#courses" className="btn-outline">Explore CU Online programmes <ArrowRight className="size-4" aria-hidden /></Link>
          </CourseCarousel>
        </div>
      </section>
      <AllProgrammes courses={programs} />

      {/* 4. Choose a university (with admission banners) */}
      <section id="universities" className="section relative isolate scroll-mt-28 overflow-hidden bg-tint">
        <Aurora />
        <div className="container-x">
          <div data-reveal>
            <SectionHeading eyebrow="Partner universities" title="Learn from India's leading universities" text="Compare programmes, fees and recognition — and choose the university that fits your goals." />
          </div>
          <ul className="swipe-row mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {partners.map((u, i) => (
              <li key={u.slug} data-reveal style={delay(i)} className="card card-hover group flex flex-col overflow-hidden">
                <div className="relative h-44 overflow-hidden">
                  <Image src={u.image} alt="" fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-linear-to-t from-navy/85 via-navy/25 to-transparent" aria-hidden />
                  {u.mode && <span className="absolute right-3 top-3 rounded-full bg-gold px-2.5 py-0.5 text-xs font-bold text-navy">{u.mode}</span>}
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
          <div className="mt-14" data-reveal>
            <h3 className="mb-5 text-center font-display text-2xl font-bold sm:text-3xl">Admissions open now</h3>
            <AdmissionBanners banners={admissionBanners} />
          </div>
          <NumberTiles className="mt-14" title="Our partner universities in numbers" items={partnerNumbers} />
        </div>
      </section>

      {/* 5. Is the degree valid? Approvals, UGC notice, what it is good for */}
      <RecognitionStrip />

      <DegreeEquivalence />

      <section id="recognition" className="section scroll-mt-28 bg-white">
        <div className="container-x">
          <div data-reveal>
            <SectionHeading eyebrow="Benefits of UGC" title="What you can do with your online degree" text="Under the UGC Regulations, 2020, a UGC-entitled online degree carries the same value as a regular degree." />
          </div>
          <ul className="swipe-row mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ugcBenefits.map((b, i) => (
              <li key={b.title} data-reveal style={delay(i % 3, 80)} className="tile card-hover flex gap-4 p-5">
                <span className="tile-icon size-12"><b.Icon className="size-6" aria-hidden /></span>
                <div>
                  <h3 className="font-semibold text-navy">{b.title}</h3>
                  <p className="mt-1 text-sm text-muted">{b.text}</p>
                </div>
              </li>
            ))}
          </ul>

          {/* WES evaluation support */}
          <div data-reveal className="mt-6 grid items-center gap-6 rounded-2xl border-2 border-gold bg-gold-50 p-6 lg:grid-cols-[auto_1fr_1.1fr] lg:gap-8 lg:p-8">
            <span className="grid h-20 w-32 place-items-center rounded-2xl bg-white p-3 shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element -- official WES logo (authorised use) */}
              <img src="/logos/wes.svg" alt="World Education Services (WES) logo" className="h-full w-auto" />
            </span>
            <div>
              <h3 className="font-display text-2xl font-bold">Going abroad? We help with WES evaluation</h3>
              <p className="mt-2 text-sm text-muted">World Education Services (WES) evaluates Indian degrees for study, work and immigration in the USA and Canada.</p>
            </div>
            <div>
              <ul className="grid gap-2.5 text-sm font-medium text-navy sm:grid-cols-2">
                {["Choosing a suitable programme", "Requesting official transcripts", "Preparing your WES application", "Next steps after evaluation"].map((x) => (
                  <li key={x} className="flex items-center gap-2"><CheckCircle2 className="size-5 shrink-0 text-gold-600" aria-hidden /> {x}</li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-muted">WES evaluates every application individually; the result is decided by WES.</p>
            </div>
          </div>
          <p className="mt-6 text-center text-xs text-muted">Benefits apply to programmes on the UGC-DEB entitled list — our counsellors help you confirm this before admission.</p>
        </div>
      </section>

      {/* 6. Why College Universe */}
      <section className="section relative isolate overflow-hidden bg-tint">
        <Aurora />
        <div className="container-x">
          <div data-reveal>
            <SectionHeading eyebrow={`Why ${site.name}?`} title="Everything you need to study online" text="We help you choose the right university, complete admission and succeed in your programme — and we stay with you afterwards." />
          </div>
          <ul className="swipe-row mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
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

      {/* Mid-page counsellor call-to-action */}
      <section id="talk-to-expert" aria-labelledby="expert-h" className="bg-tint pb-16 sm:pb-20">
        <div className="container-x">
          <div data-reveal="zoom" className="relative isolate overflow-hidden rounded-3xl bg-navy shadow-[0_30px_60px_-24px_rgb(20_43_74/0.55)]">
            <div className="relative h-64 sm:h-80 lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[48%]">
              <Image src={imageUrl(HOME.one("counsellor"))} alt="Admission counsellor at her desk" fill sizes="(min-width: 1024px) 600px, 100vw" className="object-cover object-[center_28%]" />
              <p className="absolute bottom-4 right-4 flex items-center gap-2.5 rounded-full bg-white px-4 py-2.5 text-sm font-bold text-navy shadow-lg lg:bottom-6 lg:right-6">
                <span className="relative flex size-2.5" aria-hidden><span className="absolute inset-0 animate-ping rounded-full bg-green-500 opacity-70 motion-reduce:hidden" /><span className="relative size-2.5 rounded-full bg-green-600" /></span>
                Available 24×7
              </p>
            </div>
            {/* Navy panel with a curved gold edge, as in the admission banners */}
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-y-0 left-0 hidden h-full w-[64%] lg:block" aria-hidden>
              <path d="M0 0H86C76 30 104 64 94 100H0Z" fill="white" />
              <path d="M0 0H85C75 30 103 64 93 100H0Z" fill="#f4b942" />
              <path d="M0 0H83C73 30 101 64 91 100H0Z" fill="#142b4a" />
            </svg>
            <div className="h-1.5 bg-gold lg:hidden" aria-hidden />
            <div className="relative p-6 text-white sm:p-10 lg:w-[53%] lg:py-12 lg:pl-12 lg:pr-6">
              <p className="eyebrow text-gold"><span className="h-px w-6 bg-gold" aria-hidden /> Talk to an expert</p>
              <h2 id="expert-h" className="mt-3 font-display text-3xl font-bold leading-tight text-white sm:text-[2.5rem]">Take the first step with <span className="text-gold">advice from our counsellor</span></h2>
              <p className="mt-3 max-w-lg text-slate-200">Not sure which university or programme is right for you? Get free, personalised guidance.</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {["Eligibility check", "Fee comparison", "Degree recognition"].map((p) => (
                  <li key={p} className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-sm font-semibold text-white"><CheckCircle2 className="size-4 text-gold" aria-hidden /> {p}</li>
                ))}
              </ul>
              <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
                <a href="#enquiry" className="btn-gold min-h-12 px-6 text-base shadow-lg">Request a Call Back <ArrowRight className="size-5" aria-hidden /></a>
                <a href={site.contact.phoneHref} className="group flex items-center gap-3">
                  <span className="grid size-12 place-items-center rounded-full bg-white/10 text-gold ring-1 ring-gold/60 transition-colors group-hover:bg-gold group-hover:text-navy"><Phone className="size-5" aria-hidden /></span>
                  <span className="leading-tight"><span className="block text-xs text-slate-300">Or call us now</span><span className="block whitespace-nowrap text-lg font-bold text-white">{site.contact.phone}</span></span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. How to get admission */}
      <section id="admission-process" className="section scroll-mt-28 bg-white">
        <div className="container-x">
          <div data-reveal>
            <SectionHeading eyebrow="Admission process" title="Start your online degree in 4 easy steps" />
          </div>
          <ol className="relative mt-10 grid gap-7 md:mt-14 md:grid-cols-4 md:gap-6">
            <span className="absolute left-[12.5%] right-[12.5%] top-8 hidden border-t-2 border-dashed border-gold/60 md:block" aria-hidden />
            {admissionSteps.map((s, i) => {
              const Icon = [MessagesSquare, Sparkles, FileText, GraduationCap][i];
              return (
                <li key={s.title} data-reveal style={delay(i, 130)} className="relative max-md:flex max-md:gap-5 md:text-center">
                  <span className="relative grid size-16 shrink-0 place-items-center rounded-full bg-navy text-gold ring-8 ring-white md:mx-auto">
                    <Icon className="size-7" aria-hidden />
                    <span className="absolute -right-1 -top-1 grid size-6 place-items-center rounded-full bg-gold text-xs font-bold text-navy">{i + 1}</span>
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-navy md:mt-5">{s.title}</h3>
                    <p className="mt-1 text-sm text-muted md:mx-auto md:mt-2 md:max-w-60">{s.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* 8. How online study works */}
      <section id="how-it-works" className="section relative isolate scroll-mt-28 overflow-hidden bg-tint">
        <Aurora flip />
        <div className="container-x grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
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

      {/* 9. The degree on DigiLocker */}
      <DigiLockerBand bg={HOME.one("digilockerBg")} />

      {/* 10. Career support and where alumni work */}
      <section id="career-support" className="section scroll-mt-28 bg-white">
        <div className="container-x">
          <div data-reveal>
            <SectionHeading eyebrow="Job assistance" title="Career support that continues after your degree" text="We help you turn your online degree into a better job, promotion or career switch." />
          </div>
          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            <div data-reveal="left" className="group relative min-h-72 overflow-hidden rounded-3xl sm:min-h-96 lg:min-h-[25rem]">
              <Image src={imageUrl(HOME.one("career"))} alt="Smiling professional in an office with his team behind him" fill sizes="(min-width: 1024px) 600px, 100vw" className="object-cover object-[50%_25%] transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-linear-to-t from-navy/95 via-navy/35 via-40% to-transparent to-65%" aria-hidden />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-7">
                <p className="inline-flex items-center gap-2 rounded-full bg-gold px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-navy"><Handshake className="size-4" aria-hidden /> Job-ready support</p>
                <p className="mt-3 font-display text-2xl font-bold leading-tight sm:text-3xl">From your degree to your next job</p>
              </div>
            </div>
            <ul className="grid gap-3 min-[420px]:grid-cols-2 sm:gap-4">
              {careerSupport.map((c, i) => (
                <li key={c.title} data-reveal="zoom" style={delay(i, 80)} className="tile card-hover flex gap-4 p-4 min-[420px]:flex-col min-[420px]:gap-0 sm:p-6">
                  <span className="tile-icon size-12 sm:size-14"><c.Icon className="size-6 sm:size-7" aria-hidden /></span>
                  <div>
                    <h3 className="text-base min-[420px]:mt-4 font-bold text-navy sm:text-lg">{c.title}</h3>
                    <p className="mt-1 text-sm text-ink">{c.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal className="mt-4 flex flex-col gap-5 rounded-3xl bg-linear-to-r from-navy to-navy-700 p-5 text-white sm:p-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gold text-navy"><TrendingUp className="size-6" aria-hidden /></span>
              <div>
                <h3 className="text-lg font-bold text-white">Career counselling</h3>
                <p className="text-sm text-slate-200">Plan your next step — promotion, switch or higher study.</p>
              </div>
            </div>
            <a href="#enquiry" className="btn-gold shrink-0">Get free career guidance <ArrowRight className="size-4" aria-hidden /></a>
          </div>
        </div>
      </section>

      <AlumniLogos />

      {/* 11. Student reviews */}
      <StudentReviews bg={HOME.one("reviewsBg")} />

      {/* 12. FAQ */}
      <section id="faq" className="section relative isolate scroll-mt-28 overflow-hidden bg-tint">
        <Aurora />
        <div className="container-x grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.45fr] lg:gap-14">
          {/* Phones: heading, then the questions, then the contact card */}
          <div data-reveal="left" className="max-lg:contents lg:sticky lg:top-32 lg:self-start">
            <SectionHeading align="left" eyebrow="FAQ" title="Questions about online degrees" text="Clear answers to what students ask us most." />
            <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-navy-900 max-lg:order-2 lg:mt-8 via-navy to-navy-700 p-6 text-white shadow-[var(--shadow-lift)] sm:p-7">
              <MessageCircleQuestion className="absolute -right-6 -top-6 size-36 text-white/5" aria-hidden />
              <h3 className="font-display text-2xl font-bold text-white">Still have a question?</h3>
              <p className="mt-2 text-sm text-slate-200">Our counsellors are available 24×7 to help you, free of charge.</p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <a href={site.contact.phoneHref} className="btn bg-white text-navy hover:bg-gold-50"><Phone className="size-4 text-royal" aria-hidden /> Call now</a>
                <a href={`https://wa.me/${site.contact.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer" className="btn bg-white text-navy hover:bg-gold-50"><MessageCircle className="size-4 text-success" aria-hidden /> WhatsApp</a>
                <a href="#enquiry" className="btn-gold sm:col-span-2">Ask a counsellor <ArrowRight className="size-4" aria-hidden /></a>
              </div>
            </div>
          </div>
          <div data-reveal="right" className="max-lg:order-1"><FaqList items={homeFaqs} /></div>
        </div>
      </section>

      {/* 13. Enquiry form */}
      <section id="enquiry-section" className="section relative isolate scroll-mt-24 overflow-hidden bg-navy">
        <Image src={imageUrl(HOME.one("counsellingBg"))} alt="" fill sizes="50vw" className="-z-20 object-cover opacity-25" />
        <div className="absolute inset-0 -z-10 bg-linear-to-br from-navy via-navy/90 to-royal/40" aria-hidden />
        <div className="container-x grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_1.05fr]">
          <div data-reveal="left">
            <p className="eyebrow text-gold"><span className="h-px w-6 bg-gold" aria-hidden /> Free career counselling</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-5xl">Not sure which online degree is right for you?</h2>
            <p className="mt-5 text-lg text-slate-300">Share a few details and a {site.name} counsellor will call you back — free, with honest advice and no pressure.</p>
            <ul className="swipe-row mt-8 grid gap-3">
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
                    <span className="rounded-full bg-gold px-2 py-0.5 text-xs font-bold uppercase tracking-wider text-navy">Popular</span>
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
    </>
  );
}
