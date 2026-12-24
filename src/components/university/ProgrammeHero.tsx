import Image from "next/image";
import { ArrowRight, Award, CalendarCheck, CheckCircle2, GraduationCap, Landmark, Layers, MonitorPlay } from "lucide-react";
import { Breadcrumbs, CollegeLogo } from "@/components/ui";
import type { College } from "@/data/colleges";
import { inr } from "@/lib/format";
import HeroFrame from "./HeroFrame";
import { lookFor } from "./UniversityHero";

type Props = {
  uni: College;
  title: string;
  crumb: string;
  tagline: string;
  points: string[];
  photo: string;
  duration: string;
  level: string;
  credits: number;
  /** Lowest regular semester fee, and the same with the early bird discount. */
  fee?: number;
  earlyBird?: number;
};

/** Course page header in the same look as the university header: one course photo, course length, fee and four facts. */
export default function ProgrammeHero({ uni, title, crumb, tagline, points, photo, duration, level, credits, fee, earlyBird }: Props) {
  const look = lookFor(uni);
  const full = uni.name.split(" – ")[1] ?? uni.name;
  const years = parseInt(duration, 10);
  const semesters = duration.match(/\((\d+ semesters?)\)/)?.[1];
  const facts = [
    { Icon: GraduationCap, label: "Degree level", value: level },
    { Icon: MonitorPlay, label: "Learning mode", value: "100% online" },
    { Icon: CalendarCheck, label: "Exams", value: look.exams },
    credits > 0 ? { Icon: Layers, label: "Total credits", value: String(credits) } : { Icon: Award, label: "Recognised degree", value: "UGC-entitled" },
  ];
  const campus = look.about[0] ?? look.photos[0];
  return (
    <HeroFrame
      accent={look.accent}
      photo={<Image src={photo} alt="" fill priority sizes="(min-width: 1024px) 56vw, 100vw" className="object-cover" />}
      medal={years ? { top: "Course length", value: String(years), suffix: years > 1 ? "yrs" : "yr", bottom: semesters ?? duration } : look.big}
      round={{ src: campus.src, position: campus.position, caption: full, Icon: Landmark }}
      facts={facts}
    >
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: uni.shortName, href: `/universities/${uni.slug}` }, { label: crumb }]} />
      <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-3">
        <CollegeLogo college={uni} size="lg" />
        <span className="rounded-full bg-gold px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-navy">Admissions open</span>
      </div>
      <h1 className={`mt-4 text-balance font-display font-bold leading-[1.08] text-white ${title.length > 24 ? "text-3xl sm:text-4xl lg:text-[2.35rem]" : "text-[2.5rem] sm:text-5xl lg:text-[3.1rem]"}`}>
        {title}
        <span className="sr-only"> at {full}</span>
      </h1>
      <p className="mt-2.5 text-lg font-medium leading-snug text-gold">{tagline}</p>
      <ul className="mt-4 grid gap-x-5 gap-y-1.5 text-[0.95rem] font-medium leading-snug text-white sm:grid-cols-2">
        {points.slice(0, 4).map((p) => (
          <li key={p} className="flex items-start gap-2"><CheckCircle2 className="mt-px size-[1.15rem] shrink-0 text-gold" aria-hidden /> {p}</li>
        ))}
      </ul>
      <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-4 lg:flex-nowrap xl:gap-x-5">
        {fee && (
          <p className="whitespace-nowrap border-l-4 border-gold pl-3 text-white max-sm:w-full">
            <span className="block text-xs font-medium text-white/85">Fees from</span>
            <span className="text-3xl font-extrabold lining-nums leading-none lg:max-xl:text-2xl">{inr(earlyBird ?? fee)}</span><span className="text-sm text-white/85"> / semester{earlyBird ? "*" : ""}</span>
          </p>
        )}
        <a href="#enquiry" className="btn-gold min-h-12 whitespace-nowrap px-5 text-base max-sm:flex-1 max-sm:px-3">Apply Now <ArrowRight className="size-5" aria-hidden /></a>
        <a href="#fees" className="btn-ghost-light min-h-12 whitespace-nowrap px-5 text-base max-sm:flex-1 max-sm:px-3">View Fees</a>
      </div>
      {fee && earlyBird && <p className="mt-2 text-xs text-white/80">*With the {Math.round((1 - earlyBird / fee) * 100)}% early bird discount, when the fee is deposited in the first 30 days. <span className="whitespace-nowrap">Regular fee {inr(fee)}.</span></p>}
    </HeroFrame>
  );
}
