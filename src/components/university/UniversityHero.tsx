import { ArrowRight, BadgeCheck, BookOpen, CalendarCheck, CheckCircle2, GraduationCap, MapPin, MonitorPlay } from "lucide-react";
import { Breadcrumbs, CollegeLogo } from "@/components/ui";
import { imageUrl, type College } from "@/data/colleges";
import { inr } from "@/lib/format";
import HeroFrame from "./HeroFrame";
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
      { src: "/campus/dbu-online/4.webp", alt: "Campus view, Desh Bhagat University" },
      { src: "/campus/dbu-online/3.webp", alt: "Academic block, Desh Bhagat University", cropCorner: true },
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
    <HeroFrame
      accent={accent}
      photo={<CampusFade photos={look.photos} />}
      medal={look.big}
      round={{ src: look.student.id.startsWith("/") ? look.student.id : imageUrl(look.student.id), position: look.student.position, caption: "Study from anywhere", Icon: MonitorPlay }}
      facts={facts}
    >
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
    </HeroFrame>
  );
}
