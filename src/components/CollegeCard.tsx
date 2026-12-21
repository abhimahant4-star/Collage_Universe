import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, MapPin } from "lucide-react";
import { inr } from "@/lib/format";
import type { College } from "@/data/colleges";
import { CollegeLogo } from "./ui";

export default function CollegeCard({ college, priority = false }: { college: College; priority?: boolean }) {
  const href = `/universities/${college.slug}`;
  const popular = college.courses.slice(0, 3);
  const more = college.courses.length - popular.length;

  return (
    <article className="card card-hover group flex flex-col overflow-hidden">
      <Link href={href} className="relative block aspect-[16/10] overflow-hidden bg-slate-200" tabIndex={-1} aria-hidden>
        <Image
          src={college.image}
          alt=""
          fill
          priority={priority}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className={`object-cover transition-transform duration-500 ${college.slug === "dbu-online" ? "origin-bottom-right scale-[1.22] group-hover:scale-[1.27]" : "group-hover:scale-105"}`} // DBU: hides the logo printed in the photo corner
        />
        <span className="absolute left-3 top-3 flex gap-1.5">
          <span className="flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-navy">
            {college.sample ? college.type : <><BadgeCheck className="size-3.5 text-royal" aria-hidden /> UGC Entitled</>}
          </span>
          {college.mode && <span className="rounded-full bg-gold px-2.5 py-1 text-xs font-semibold text-navy">{college.mode}</span>}
        </span>
      </Link>
      <div className="relative flex flex-1 flex-col p-5 pt-0">
        <div className="-mt-6 mb-3">
          <CollegeLogo college={college} />
        </div>
        <h3 className="font-display text-xl font-semibold leading-snug">
          <Link href={href} className="hover:text-royal">
            {college.name}
          </Link>
        </h3>
        <p className="mt-1.5 flex items-center gap-1.5 text-sm text-muted">
          <MapPin className="size-4 text-royal" aria-hidden /> {college.location}
        </p>
        <p className="mt-3 line-clamp-3 text-sm text-muted">{college.intro}</p>

        <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Popular courses</p>
        <ul className="mt-2 flex flex-wrap gap-1.5">
          {popular.map((c) => (
            <li key={c.id} className="rounded-md bg-royal-50 px-2 py-1 text-xs font-medium text-royal-700">
              {c.short}
            </li>
          ))}
          {more > 0 && <li className="rounded-md bg-surface px-2 py-1 text-xs font-medium text-muted">+{more} more</li>}
        </ul>

        <p className="mt-4 border-t border-line pt-3 text-sm text-muted">
          {college.hasFees ? (
            <>Fees from <strong className="text-navy">{inr(college.minSemesterFee!)}</strong> / semester</>
          ) : (
            <>Fees: <strong className="text-navy">on request</strong></>
          )}
        </p>

        <div className="mt-auto grid grid-cols-2 gap-2 pt-4">
          <Link href={href} className="btn-outline whitespace-nowrap px-3" aria-label={`View details of ${college.name}`}>
            View Details
          </Link>
          <Link href={`${href}#enquiry`} className="btn-primary whitespace-nowrap px-3" aria-label={`Enquire now about ${college.name}`}>
            Enquire Now
          </Link>
        </div>
      </div>
    </article>
  );
}
