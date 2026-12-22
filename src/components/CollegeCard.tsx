import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, BadgeCheck, BookOpen, CalendarCheck, MapPin } from "lucide-react";
import { inr } from "@/lib/format";
import type { College } from "@/data/colleges";
import { CollegeLogo } from "./ui";
import { lookFor } from "./university/UniversityHero";

/** University card: photo with the name on it, three facts to compare, courses, fee and two buttons. */
export default function CollegeCard({ college, priority = false }: { college: College; priority?: boolean }) {
  const href = `/universities/${college.slug}`;
  const popular = college.courses.slice(0, 3);
  const more = college.courses.length - popular.length;
  const [short, full] = college.name.split(" – ");
  const look = lookFor(college);
  const grade = look.fact.value.startsWith("NAAC") ? look.fact.value : look.big.top === "NAAC grade" ? `NAAC ${look.big.value}` : null;
  const facts = [
    { Icon: BookOpen, value: String(college.courses.length), label: "Courses" },
    grade ? { Icon: Award, value: grade.replace("NAAC ", ""), label: "NAAC" } : { Icon: Award, value: "UGC", label: "Entitled" },
    { Icon: CalendarCheck, value: look.exams, label: "Exams" },
  ];

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1.5 hover:border-gold hover:shadow-[var(--shadow-lift)]">
      <Link href={href} className="relative block aspect-[16/11] overflow-hidden bg-navy" tabIndex={-1} aria-hidden>
        <Image
          src={college.image}
          alt=""
          fill
          priority={priority}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className={`object-cover transition-transform duration-500 ${college.slug === "dbu-online" ? "origin-bottom-right scale-[1.22] group-hover:scale-[1.27]" : "group-hover:scale-105"}`} // DBU: hides the logo printed in the photo corner
        />
        <span className="absolute inset-0 bg-linear-to-t from-navy-900/95 via-navy-900/35 via-35% to-transparent to-65%" />
        <span className="absolute left-4 top-4 flex gap-1.5">
          <span className="flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-xs font-bold text-navy shadow-md">
            {college.sample ? college.type : <><BadgeCheck className="size-3.5 text-royal" aria-hidden /> UGC Entitled</>}
          </span>
          {college.mode && <span className="rounded-full bg-gold px-2.5 py-1 text-xs font-bold text-navy shadow-md">{college.mode}</span>}
        </span>
        <span className="absolute inset-x-5 bottom-10 flex items-center gap-1.5 text-sm font-medium text-white">
          <MapPin className="size-4 shrink-0 text-gold" /> {college.location}
        </span>
      </Link>

      <div className="relative flex flex-1 flex-col border-t-[3px] border-gold p-5 pt-0">
        <div className="-mt-7 mb-3.5">
          <CollegeLogo college={college} />
        </div>
        <h3 className="leading-snug">
          <Link href={href} className="hover:text-royal">
            <span className="block font-display text-2xl font-bold">{short}</span>
            {full && <span className="block text-sm font-medium text-muted">{full}</span>}
          </Link>
        </h3>

        <dl className="mt-4 grid grid-cols-[1fr_1fr_1.35fr] divide-x divide-white/15 rounded-2xl bg-linear-to-r from-navy to-navy-700 py-3 text-center text-white">
          {facts.map(({ Icon, value, label }) => (
            <div key={label} className="flex flex-col items-center px-1">
              <Icon className="size-4 text-gold" aria-hidden />
              <dt className="order-3 mt-0.5 text-[11px] leading-tight text-slate-300">{label}</dt>
              <dd className="mt-1.5 whitespace-nowrap text-[13px] font-extrabold lining-nums leading-tight xl:text-[15px]">{value}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-4 text-xs font-bold uppercase tracking-wider text-navy">Popular courses</p>
        <ul className="mt-2 flex flex-wrap gap-1.5">
          {popular.map((c) => (
            <li key={c.id} className="rounded-full border border-gold/50 bg-gold-50 px-3 py-1 text-xs font-semibold text-navy">
              {c.short}
            </li>
          ))}
          {more > 0 && <li className="rounded-full bg-surface px-3 py-1 text-xs font-semibold text-muted">+{more} more</li>}
        </ul>

        <div className="mt-auto pt-5">
          <p className="flex items-end justify-between gap-2 border-t border-dashed border-line pt-4 text-sm text-muted">
            {college.hasFees ? (
              <><span className="whitespace-nowrap">Fees from</span><span className="whitespace-nowrap"><strong className="text-xl xl:text-2xl font-extrabold lining-nums leading-none text-navy">{inr(college.minSemesterFee!)}</strong> / sem</span></>
            ) : (
              <><span>Fees</span><strong className="text-lg leading-none text-navy">On request</strong></>
            )}
          </p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            <Link href={`${href}#enquiry`} className="btn-outline flex-1 whitespace-nowrap px-3" aria-label={`Enquire now about ${college.name}`}>
              Enquire
            </Link>
            <Link href={href} className="btn-gold flex-[1.4] whitespace-nowrap px-3" aria-label={`View details of ${college.name}`}>
              View Details <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
