import Image from "next/image";
import { ArrowRight, BookOpen, Building2, CheckCircle2, GraduationCap, Headphones } from "lucide-react";
import AwardMedal from "@/components/home/AwardMedal";
import { Breadcrumbs } from "@/components/ui";
import { leaders } from "@/data/about";
import { site } from "@/data/site";

const POINTS = ["Many universities, one platform", "Honest, friendly counselling", "Clear fees and course details", "Help at every admission step"];
const FACTS = [
  { Icon: Building2, value: String(site.partnerUniversities), label: "Partner universities" },
  { Icon: GraduationCap, value: `${site.onlineProgrammes}+`, label: "Online programmes" },
  { Icon: BookOpen, value: "3 levels", label: "UG, PG & diploma" },
  { Icon: Headphones, value: "Free", label: "Admission counselling" },
];
/** Zooms the small round pictures in on the face. */
const FACE: Record<string, React.CSSProperties> = {
  CEO: { objectPosition: "45% 0%", transform: "scale(2.3)", transformOrigin: "50% 17%" },
  Director: { objectPosition: "50% 0%", transform: "scale(1.9)", transformOrigin: "51% 24%" },
};

function LeadersCard({ className = "" }: { className?: string }) {
  return (
    <a href="#leadership" className={`group flex w-fit items-center gap-3 rounded-2xl bg-white p-2.5 pr-5 shadow-[var(--shadow-lift)] ring-1 ring-line transition-colors hover:ring-gold ${className}`}>
      <span className="flex -space-x-3">
        {leaders.map((l) => (
          <span key={l.role} className="relative size-12 overflow-hidden rounded-full border-[3px] border-white bg-tint outline-2 outline-gold sm:size-14">
            <Image src={l.photo} alt="" fill sizes="240px" style={FACE[l.role]} className="object-cover" />
          </span>
        ))}
      </span>
      <span className="leading-tight">
        <span className="block font-bold text-navy group-hover:text-royal">Meet our leaders</span>
        <span className="block text-sm text-muted">CEO & Director</span>
      </span>
    </a>
  );
}

/** About page header: one still photo behind a curved light panel, what we do in a few words, and the key facts below. */
export default function AboutHero() {
  return (
    <section className="relative bg-white">
      <div className="relative isolate overflow-hidden bg-[#eef3fb]">
        {/* Photo: strip on top on phones and tablets, right side on desktop */}
        <div className="relative -z-20 h-52 overflow-hidden sm:h-72 lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[56%]">
          <Image src="/about/graduate-hd.webp" alt="A smiling graduate holding her degree in front of a university building" fill priority sizes="(min-width: 1024px) max(1200px, 56vw), 120vw" className="object-cover object-[60%_20%] lg:object-[52%_8%]" />
          <div className="absolute inset-0 bg-linear-to-t from-navy/45 to-transparent to-50%" aria-hidden />
        </div>
        {/* Curved panel edged in navy and gold */}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-y-0 left-0 -z-10 hidden h-full w-[64%] lg:block xl:w-[60%]" aria-hidden>
          <path d="M0 0H86C108 30 100 72 80 100H0Z" fill="#f4b942" />
          <path d="M0 0H84.600C106.600 30 98.600 72 78.600 100H0Z" fill="#142b4a" />
          <path d="M0 0H82C104 30 96 72 76 100H0Z" fill="#eef3fb" />
        </svg>
        <svg viewBox="0 0 400 400" className="pointer-events-none absolute -left-44 -top-40 -z-10 size-[34rem] text-royal/[0.06] max-lg:hidden" fill="none" stroke="currentColor" strokeWidth="26" aria-hidden>
          <circle cx="200" cy="200" r="60" /><circle cx="200" cy="200" r="120" /><circle cx="200" cy="200" r="180" />
        </svg>

        <div className="container-x relative lg:flex lg:min-h-[31rem] lg:items-center">
          <div className="slide-in min-w-0 pb-20 pt-4 lg:max-w-[34rem] lg:pb-24 lg:pt-8 xl:max-w-[36rem]">
            <Breadcrumbs tone="dark" items={[{ label: "Home", href: "/" }, { label: "About Us" }]} />
            <p className="mt-2 w-fit rounded-full bg-navy px-4 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-gold">About {site.name}</p>
            <h1 className="mt-4 font-display text-[2.3rem] font-bold leading-[1.08] text-navy sm:text-5xl xl:text-[3.05rem]">
              Empowering Education.
              <span className="mt-1 block w-fit bg-linear-to-t from-gold/60 from-35% to-transparent to-35%">Inspiring Futures.</span>
            </h1>
            <p className="mt-4 text-ink sm:text-lg">We bring multiple universities together under one roof, so you can explore courses, compare fees and choose your future with the right guidance.</p>
            <ul className="mt-5 grid gap-x-5 gap-y-2 text-[0.95rem] font-semibold text-navy sm:grid-cols-2">
              {POINTS.map((p) => (
                <li key={p} className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 size-5 shrink-0 text-gold-600" aria-hidden /> {p}</li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#enquiry" className="btn-gold min-h-12 px-6 text-base max-[400px]:flex-1 max-[400px]:px-3">Talk to us <ArrowRight className="size-5" aria-hidden /></a>
              <a href="#journey" className="btn min-h-12 bg-navy px-6 text-base text-white hover:bg-navy-700 max-[400px]:flex-1 max-[400px]:px-3">Our journey</a>
            </div>
            <LeadersCard className="mt-6 lg:hidden" />
          </div>
        </div>

        <AwardMedal top="Since" value="2019" bottom="Guiding students" accent="#142b4a" className="medal-in absolute! right-4 top-52 origin-bottom-right -translate-y-[96%] [scale:0.58] sm:right-6 sm:top-72 sm:-translate-y-[80%] sm:[scale:0.8] lg:left-[56%] lg:right-auto lg:top-14 lg:w-44! lg:origin-center lg:translate-y-0 lg:[scale:1] xl:left-[51.5%] xl:w-44! [&_p]:xl:text-xs [&_p:nth-child(2)]:xl:text-5xl" />
        <LeadersCard className="absolute bottom-20 right-[max(6rem,calc((100vw-80rem)/2+2rem))] hidden lg:flex" />
      </div>

      {/* Key facts resting on the header */}
      <div className="container-x relative z-10 -mt-12">
        <dl className="grid grid-cols-2 gap-x-3 gap-y-5 rounded-2xl border-b-4 border-gold bg-white px-4 py-5 shadow-[var(--shadow-lift)] sm:px-6 sm:py-6 lg:grid-cols-4 lg:divide-x lg:divide-line lg:px-2">
          {FACTS.map((f) => (
            <div key={f.label} className="flex items-center gap-2.5 sm:gap-4 lg:justify-center lg:px-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-navy text-gold shadow-md max-[359px]:hidden sm:size-14 sm:rounded-2xl"><f.Icon className="size-5 sm:size-7" aria-hidden /></span>
              <div className="flex min-w-0 flex-col">
                <dt className="order-2 text-xs text-muted sm:text-sm">{f.label}</dt>
                <dd className="whitespace-nowrap font-display text-lg font-bold lining-nums leading-tight text-navy sm:text-2xl">{f.value}</dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
      <div className="h-8" aria-hidden />
    </section>
  );
}
