import Image from "next/image";
import { ArrowRight, BadgeCheck, BookOpen, CalendarCheck, CheckCircle2, GraduationCap, MapPin, MonitorPlay } from "lucide-react";
import AwardMedal from "@/components/home/AwardMedal";
import { Breadcrumbs, CollegeLogo } from "@/components/ui";
import { imageUrl, type College } from "@/data/colleges";
import { inr } from "@/lib/format";
import CampusFade, { type CampusPhoto } from "./CampusFade";

type Look = {
  tint: string;
  /** The one number shown on the seal. */
  big: { top: string; value: string; suffix?: string; bottom: string };
  points: string[];
  exams: string;
  fact: { label: string; value: string };
  photos: CampusPhoto[];
  /** Two photos for the About section, different from the header ones. */
  about: CampusPhoto[];
  /** Stock photo of students in its own frame (never merged into the campus photo). */
  student: { id: string; position?: string };
};

/** Header look of each university. Figures repeat what the university data already says. */
const LOOKS: Record<string, Look> = {
  "cu-online": {
    tint: "#fdf3ee",
    big: { top: "Early bird discount", value: "25", suffix: "%", bottom: "In the first 30 days" },
    points: ["No-cost EMI plan available", "Harvard certified modules", "Microsoft-certified options", "24/7 AI learner support"],
    fact: { label: "Accredited university", value: "NAAC A+" },
    exams: "On demand",
    photos: [
      { src: "/campus/cu-online/1.webp", alt: "Campus block, Chandigarh University" },
      { src: "/campus/cu-online/3.webp", alt: "Chandigarh University campus buildings" },
      { src: "/campus/cu-online/2.webp", alt: "Academic block, Chandigarh University" },
    ],
    about: [
      { src: "/campus/cu-online/gate-1.webp", alt: "Main gate, Chandigarh University campus" },
      { src: "/campus/cu-online/flags.webp", alt: "International flags across the Chandigarh University campus" },
    ],
    student: { id: "/students/reading.webp" },
  },
  "lpu-online": {
    tint: "#fff4ea",
    big: { top: "NIRF rank", value: "31", bottom: "Among Indian universities" },
    points: ["UGC Category-1 university", "AICTE-approved MBA & MCA", "Exams on laptop or phone", "Live classes and LMS app"],
    fact: { label: "Highest accreditation", value: "NAAC A++" },
    exams: "From home",
    photos: [
      { src: "/campus/lpu-online/1.webp", alt: "Lovely Professional University campus" },
    ],
    about: [
      { src: "/campus/lpu-online/2.webp", alt: "Landscaped campus, Lovely Professional University" },
      { src: "/campus/lpu-online/3.webp", alt: "Students walking on the Lovely Professional University campus" },
    ],
    student: { id: "px:16461275", position: "62% 50%" },
  },
  "guru-kashi-university": {
    tint: "#eef4fb",
    big: { top: "NAAC grade", value: "A++", bottom: "Highest NAAC grade" },
    points: ["Proctored online exams", "Notes by GKU faculty", "One-year diplomas", "Six M.A. specialisations"],
    fact: { label: "Entitled degrees", value: "UGC" },
    exams: "From home",
    photos: [
      { src: "/campus/guru-kashi-university/aerial-hq.webp", alt: "Aerial view of the Guru Kashi University campus", position: "35% 50%" },
      { src: "/campus/guru-kashi-university/4.webp", alt: "Cultural programme at Guru Kashi University" },
    ],
    about: [
      { src: "/campus/guru-kashi-university/3.webp", alt: "Students in a classroom at Guru Kashi University" },
      { src: "/campus/guru-kashi-university/2.webp", alt: "Group of students at Guru Kashi University" },
    ],
    student: { id: "px:4308093", position: "60% 40%" },
  },
  "dbu-online": {
    tint: "#eef5fc",
    big: { top: "Book your seat", value: "₹10K", bottom: "To start your admission" },
    points: ["Live expert sessions", "No-cost EMI available", "UGC-entitled degrees", "One-week campus visit"],
    fact: { label: "Accredited university", value: "NAAC A+" },
    exams: "On demand",
    photos: [
      { src: "/campus/dbu-online/1.webp", alt: "Main building, Desh Bhagat University", cropCorner: true },
      { src: "/campus/dbu-online/2.webp", alt: "Campus lawns, Desh Bhagat University", cropCorner: true },
    ],
    about: [
      { src: "/campus/dbu-online/3.webp", alt: "Academic block, Desh Bhagat University", cropCorner: true },
      { src: "/campus/dbu-online/4.webp", alt: "Campus view, Desh Bhagat University" },
    ],
    student: { id: "px:8837155", position: "48% 50%" },
  },
};

/** The look of a university, with a plain fallback for ones added later. */
export function lookFor(college: College): Look & { accent: string } {
  const look = LOOKS[college.slug] ?? {
    tint: "#f1f3f8",
    big: { top: "Online programmes", value: String(college.courses.length), bottom: "To choose from" },
    points: college.highlights.slice(0, 4),
    fact: { label: "Learning mode", value: "Online" },
    exams: "Online",
    photos: [{ src: college.hero ?? college.image, alt: `${college.shortName} campus` }],
    about: college.campus.length ? college.campus.slice(0, 2) : [{ src: college.image, alt: `${college.shortName} campus` }],
    student: { id: "px:9159640", position: "50% 62%" },
  };
  return { ...look, accent: college.brandColor ?? "#1d4f91" };
}

/** Header in the university's own colour: bold panel, clean campus photo, one key figure and a fact card. */
export default function UniversityHero({ college }: { college: College }) {
  const look = lookFor(college);
  const { accent } = look;
  const [short, full] = college.name.split(" – ");
  const fee = college.hasFees ? inr(college.minSemesterFee!) : undefined;
  const years = Array.from(new Set(college.courses.map((c) => parseInt(c.duration, 10)))).filter(Boolean).sort();
  const facts = [
    { Icon: BookOpen, label: "Online programmes", value: String(college.courses.length) },
    { Icon: BadgeCheck, ...look.fact },
    { Icon: CalendarCheck, label: "Exams", value: look.exams },
    { Icon: GraduationCap, label: "Course length", value: years.length > 1 ? `${years[0]}–${years.at(-1)} years` : `${years[0]} years` },
  ];

  return (
    <section className="relative bg-white" style={{ "--accent": accent, "--deep": `color-mix(in srgb, ${accent} 58%, #0a1526)` } as React.CSSProperties}>
      <div className="relative isolate overflow-hidden bg-linear-to-br from-(--deep) to-(--accent) lg:min-h-[28rem]">
        {/* Campus photos: strip on top on phones and tablets, right side on desktop */}
        <div className="relative -z-20 h-56 overflow-hidden sm:h-80 lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-1/2 xl:w-[56%]">
          <CampusFade photos={look.photos} />
          <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-navy/50 to-transparent to-50%" aria-hidden />
        </div>
        {/* Coloured panel with a curved gold edge */}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-y-0 left-0 -z-10 hidden h-full w-[66%] lg:block xl:w-[58%]" aria-hidden>
          <defs>
            <linearGradient id="uni-panel" x1="0" y1="0" x2="1" y2="0.6">
              <stop offset="0" stopColor="var(--deep)" /><stop offset="1" stopColor={accent} />
            </linearGradient>
          </defs>
          <path d="M0 0H84C106 30 100 72 80 100H0Z" fill="#ffffff" fillOpacity="0.35" />
          <path d="M0 0H82C104 30 98 72 78 100H0Z" fill="#f4b942" />
          <path d="M0 0H80.500C102.500 30 96.500 72 76.500 100H0Z" fill="url(#uni-panel)" />
        </svg>
        {/* Soft rings behind the text */}
        <svg viewBox="0 0 400 400" className="pointer-events-none absolute -left-40 -top-32 -z-10 size-[34rem] text-white/[0.07] max-lg:hidden" fill="none" stroke="currentColor" strokeWidth="26" aria-hidden>
          <circle cx="200" cy="200" r="60" /><circle cx="200" cy="200" r="120" /><circle cx="200" cy="200" r="180" />
        </svg>

        <div className="container-x relative lg:flex lg:min-h-[28rem] lg:items-center">
          <div className="slide-in min-w-0 pb-20 pt-5 lg:max-w-[33rem] lg:pb-16 lg:pt-3">
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Universities", href: "/#universities" }, { label: college.shortName }]} />
            <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-3">
              <CollegeLogo college={college} size="lg" />
              <div className={`flex flex-wrap items-center gap-x-3 gap-y-1.5 ${college.slug === "guru-kashi-university" ? "" : "sm:grid sm:justify-items-start"}`}>
                <span className="rounded-full bg-gold px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-navy">Admissions open</span>
                <span className="flex items-center gap-1.5 text-sm text-white/90"><MapPin className="size-4 text-gold" aria-hidden /> {college.location}</span>
              </div>
            </div>
            <h1 className="mt-4 text-balance font-display text-[2.5rem] font-bold leading-[1.05] text-white sm:text-5xl lg:text-[3.1rem]">
              {short}
              {full && <span className="mt-1 block text-[1.6rem] leading-tight text-gold sm:text-3xl">{full}</span>}
            </h1>
            <ul className="mt-4 grid gap-x-5 gap-y-1.5 text-[0.95rem] font-medium text-white min-[420px]:grid-cols-2">
              {look.points.map((p) => (
                <li key={p} className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 size-[1.15rem] shrink-0 text-gold" aria-hidden /> {p}</li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-4 lg:flex-nowrap xl:gap-x-5">
              {fee && (
                <p className="border-l-4 border-gold whitespace-nowrap pl-3 text-white max-sm:w-full">
                  <span className="block text-xs font-medium text-white/85">Fees from</span>
                  <span className="text-3xl font-extrabold lining-nums leading-none lg:max-xl:text-2xl">{fee}</span><span className="text-sm text-white/85"> / semester{college.hasEbd ? "*" : ""}</span>
                </p>
              )}
              <a href="#enquiry" className="btn-gold min-h-12 whitespace-nowrap px-5 text-base max-sm:flex-1 max-sm:px-3">Apply Now <ArrowRight className="size-5" aria-hidden /></a>
              <a href={college.hasFees ? "#fees" : "#courses"} className="btn-ghost-light min-h-12 whitespace-nowrap px-5 text-base max-sm:flex-1 max-sm:px-3">{college.hasFees ? "View Fees" : "View Courses"}</a>
            </div>
            {college.hasEbd && <p className="mt-2 text-xs text-white/80">*With the 25% early bird discount, when the fee is deposited in the first 30 days.</p>}
          </div>
        </div>

        {/* Key figure on the curve, student photo in a round frame */}
        <AwardMedal {...look.big} accent={accent} className="medal-in absolute! right-4 top-56 origin-bottom-right -translate-y-[94%] [scale:0.6] sm:right-6 sm:top-80 sm:-translate-y-[70%] sm:[scale:0.85] lg:left-[60%] lg:right-auto lg:top-[3.5rem] lg:w-44! lg:origin-center lg:translate-y-0 lg:[scale:1] xl:left-[52%] xl:top-[4.5rem] xl:w-52!" />
        <figure className="absolute bottom-16 right-[max(5rem,calc((100vw-80rem)/2+1rem))] hidden lg:block">
          <span className="relative block size-40 overflow-hidden rounded-full border-[6px] border-white shadow-[var(--shadow-lift)] outline-4 outline-gold xl:size-56">
            <Image src={look.student.id.startsWith("/") ? look.student.id : imageUrl(look.student.id)} alt="" fill sizes="340px" style={{ objectPosition: look.student.position }} className="object-cover" />
          </span>
          <figcaption className="absolute -bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-gold px-4 py-1.5 text-sm font-bold text-navy shadow-lg"><MonitorPlay className="size-4" aria-hidden /> Study from anywhere</figcaption>
        </figure>
      </div>

      {/* Fact card resting on the header */}
      <div className="container-x relative z-10 -mt-12">
        <dl className="grid grid-cols-2 gap-x-3 gap-y-5 rounded-2xl border-b-4 border-(--accent) bg-white px-4 py-5 shadow-[var(--shadow-lift)] sm:px-6 lg:grid-cols-4 lg:divide-x lg:divide-line lg:px-2">
          {facts.map((f) => (
            <div key={f.label} className="flex items-center gap-3 lg:px-5">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-(--accent) text-white max-[359px]:hidden"><f.Icon className="size-5" aria-hidden /></span>
              <div className="flex min-w-0 flex-col">
                <dt className="order-2 text-xs text-muted sm:text-sm">{f.label}</dt>
                <dd className="font-bold lining-nums leading-tight text-navy sm:text-xl">{f.value}</dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
      <div className="h-6" aria-hidden />
    </section>
  );
}
