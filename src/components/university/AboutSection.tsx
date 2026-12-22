import { Building2, Info, Landmark, LayoutGrid } from "lucide-react";
import { facilityInfo } from "@/components/icons";
import { SectionHeading } from "@/components/ui";
import type { College } from "@/data/colleges";
import AboutPhotos from "./AboutPhotos";
import { lookFor } from "./UniversityHero";

/** About the university: introduction beside its photos and facilities, then history and campus cards. */
export default function AboutSection({ college }: { college: College }) {
  const [lead, ...rest] = college.overview;
  const cards = [
    { Icon: Landmark, title: "History & background", text: college.history },
    { Icon: Building2, title: "Infrastructure", text: college.infrastructure },
  ].filter((c) => c.text);
  return (
    <div className="container-x grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
      <div data-reveal="left">
        <SectionHeading align="left" eyebrow="About the institution" title={`About ${college.shortName}`} />
        {college.sample && (
          <p className="mt-5 flex gap-2 rounded-lg border border-gold/40 bg-gold-50 px-4 py-3 text-sm text-ink">
            <Info className="mt-0.5 size-4 shrink-0 text-gold-600" aria-hidden /> Sample profile — this institution is placeholder content and will be replaced with verified information.
          </p>
        )}
        <p className="mt-6 rounded-r-2xl border-l-4 border-gold bg-gold-50 px-5 py-4 text-lg font-medium leading-relaxed text-navy">{lead}</p>
        {rest.length > 0 && <div className="mt-5 space-y-4 leading-relaxed text-muted">{rest.map((p) => <p key={p}>{p}</p>)}</div>}
      </div>

      <aside data-reveal="right" className="grid gap-8">
        <AboutPhotos photos={lookFor(college).about} count={college.courses.length} place={college.location} />
        {college.facilities.length > 0 && (
          <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-[var(--shadow-card)]">
            <h3 className="flex items-center gap-3 border-b-[3px] border-gold bg-linear-to-r from-navy to-navy-700 px-5 py-4 text-lg font-bold text-white">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/10 text-gold ring-1 ring-white/20"><LayoutGrid className="size-5" aria-hidden /></span>
              Facilities
            </h3>
            <ul className="grid grid-cols-2 gap-2.5 p-4 sm:p-5">
              {college.facilities.map((f) => {
                const { Icon, label } = facilityInfo[f];
                return (
                  <li key={f} className="flex items-center gap-2.5 rounded-xl bg-tint px-3 py-2.5 text-sm font-semibold leading-snug text-navy">
                    <Icon className="size-4 shrink-0 text-gold-600" aria-hidden /> {label}
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </aside>

      {cards.length > 0 && (
        <div data-reveal className={`grid gap-4 lg:col-span-2 ${cards.length > 1 ? "lg:grid-cols-2" : ""}`}>
          {cards.map(({ Icon, title, text }) => (
            <div key={title} className="flex gap-4 rounded-2xl border border-l-4 border-line border-l-navy bg-white p-5 shadow-[var(--shadow-card)] max-sm:flex-col sm:gap-5 sm:p-6">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-navy text-gold"><Icon className="size-6" aria-hidden /></span>
              <div>
                <h3 className="text-xl font-bold text-navy">{title}</h3>
                <p className="mt-1.5 leading-relaxed text-muted">{text}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
