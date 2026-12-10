import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, Award, BadgeCheck, CalendarCheck, Headphones, Percent, Wallet, BookOpen, Building2, CheckCircle2, Clock, FileText, GraduationCap, IndianRupee, Info, LifeBuoy, MapPin, MonitorPlay, Phone, Sparkles } from "lucide-react";
import AdmissionEnquiryForm from "@/components/AdmissionEnquiryForm";
import CollegeCard from "@/components/CollegeCard";
import FeeStructure from "@/components/FeeStructure";
import CampusGallery from "@/components/CampusGallery";
import { HeroCaption } from "@/components/HeroBackdrop";
import DigiLockerBand from "@/components/DigiLockerBand";
import HarvardCertificate from "@/components/HarvardCertificate";
import CuDegreeSample from "@/components/CuDegreeSample";
import AlumniLogos from "@/components/AlumniLogos";
import ParticlesBg from "@/components/ParticlesBg";
import Aurora from "@/components/Aurora";
import { inr } from "@/lib/format";
import { cardImage, courseImage } from "@/data/images";
import { Breadcrumbs, CollegeLogo, FaqList, SectionHeading } from "@/components/ui";
import { categoryIcons, facilityInfo } from "@/components/icons";
import { colleges, getCollege, imageUrl, relatedColleges } from "@/data/colleges";
import { categoryById } from "@/data/categories";
import { hasProgrammePages, programmeHref, programmeSlugFor } from "@/data/programmes";
import { photosFor } from "@/data/photoPlan";
import Link from "next/link";
import type { ProgrammeLevel } from "@/data/courses";
import { site } from "@/data/site";

type Params = Promise<{ slug: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return colleges.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const college = getCollege((await params).slug);
  if (!college) return {};
  const title = `${college.name}, ${college.city} — Courses & Admission`;
  const description = `${college.intro} Explore ${college.courses.length} programmes at ${college.shortName}, ${college.location}, and send a free admission enquiry.`;
  return {
    title,
    description,
    alternates: { canonical: `/universities/${college.slug}` },
    openGraph: { title, description, url: `/universities/${college.slug}`, images: [{ url: college.image, alt: college.name }] },
  };
}

const LEVELS: ProgrammeLevel[] = ["Undergraduate", "Postgraduate", "Diploma"];

export default async function CollegePage({ params }: { params: Params }) {
  const college = getCollege((await params).slug);
  if (!college) notFound();
  const PH = photosFor(`uni:${college.slug}`);
  const courseIdx = (id: string) => college.courses.findIndex((c) => c.id === id);

  const related = relatedColleges(college);
  const levels = LEVELS.filter((l) => college.courses.some((c) => c.level === l));

  const programmesCard = {
    img: cardImage("programmes"),
    Icon: BookOpen,
    title: "Academic Programmes",
    text: `${college.courses.length} programmes across ${college.categories.length} ${college.categories.length === 1 ? "stream" : "streams"}: ${college.categories.map((c) => categoryById(c).short).join(", ")}.`,
  };
  const highlightCards = college.whyCards?.length
    ? college.whyCards.map((w, i) => ({ img: "", Icon: highlightVisual(`${w.title} ${w.text}`, i).Icon, title: w.title, text: w.text }))
    : college.sample
    ? [
        { img: college.campus[0]?.src ?? cardImage("facilities"), Icon: Building2, title: "Campus Facilities", text: `${college.facilities.length} facilities including ${college.facilities.slice(0, 3).map((f) => facilityInfo[f].label.toLowerCase()).join(", ")}.` },
        programmesCard,
        { img: college.campus[1]?.src ?? cardImage("infrastructure"), Icon: Sparkles, title: "Infrastructure", text: college.highlights[1] ?? college.highlights[0] },
        { img: cardImage("support"), Icon: LifeBuoy, title: "Student Support", text: college.highlights[3] ?? "Academic mentoring and admission support for every student." },
      ]
    : [
        programmesCard,
        {
          img: cardImage("fees"),
          Icon: IndianRupee,
          title: "Flexible Fee Payment",
          text: college.hasFees
            ? `Fees from ${inr(college.minSemesterFee!)} per semester, payable per semester, annually or as a lump sum${college.hasEbd ? ", with Early Bird Discount" : ""}.`
            : "Submit an enquiry to receive the latest programme-wise fee structure.",
        },
        college.recognition
          ? { img: cardImage("recognition"), Icon: BadgeCheck, title: "Recognition", text: `${college.recognition} — as stated by the university.` }
          : { img: cardImage("online"), Icon: MonitorPlay, title: "Learning Mode", text: college.mode === "Online" ? "Programmes offered in online mode, so you can study from anywhere." : "Contact us for details of the learning mode." },
        { img: cardImage("support"), Icon: LifeBuoy, title: "Admission Support", text: "Free guidance from our counsellors on eligibility, documents and the application process." },
      ];

  const levelNames = levels.map((l) => (l === "Undergraduate" ? "UG" : l === "Postgraduate" ? "PG" : "diploma"));
  const POPULAR = ["mba", "mca", "bba", "bca", "bcom", "mcom", "ba", "ma-english", "msc-data-science", "ba-jmc", "ma-jmc"];
  const popular = Array.from(
    new Map(
      college.courses
        .map((c) => ({ c, slug: programmeSlugFor(c.id) }))
        .filter((x): x is { c: (typeof college.courses)[number]; slug: string } => !!x.slug && x.slug === x.c.id)
        .map((x) => [x.slug, x]),
    ).values(),
  )
    .sort((a, b) => (POPULAR.indexOf(a.slug) + 1 || 99) - (POPULAR.indexOf(b.slug) + 1 || 99))
    .slice(0, 4);

  const heroCaptions = [
    { title: college.recognition ?? "Admissions open", text: college.intro },
    { title: `${college.courses.length} online programmes — ${levelNames.join(", ").replace(/, ([^,]*)$/, " & $1")}`, text: "Compare programmes, eligibility and duration — and choose the one that fits your career goals." },
    {
      title: college.hasFees ? `Fees from ${inr(college.minSemesterFee!)} per semester` : "Latest fees on request",
      text: `Pay per semester, annually or as a lump sum${college.hasEbd ? " — with an early bird discount" : ""}. Free fee guidance from our counsellors.`,
    },
    { title: "Weekend exams & 24×7 support", text: "Study online, submit assignments from home, take exams on weekends and access your degree on DigiLocker." },
  ];

  return (
    <>
      {/* A. Hero */}
      <section className="relative isolate overflow-hidden bg-navy">
        <div className={`absolute inset-y-0 right-0 -z-20 ${college.heroSide ? "w-full lg:w-[56%]" : "w-full"}`}>
          <Image
            src={college.hero ?? college.campus[0]?.src ?? college.image}
            alt={`${college.shortName} campus`}
            fill
            priority
            quality={85}
            sizes={college.heroSide ? "(min-width: 1024px) 56vw, 100vw" : "100vw"}
            className={`object-cover ${college.heroSide ? "object-[50%_82%]" : "object-center"}`}
          />
          {college.heroSide && <div className="absolute inset-y-0 left-0 hidden w-2/5 bg-linear-to-r from-navy to-transparent lg:block" aria-hidden />}
        </div>
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-navy/85 via-navy/45 to-transparent" aria-hidden />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-linear-to-t from-navy/60 to-transparent" aria-hidden />
        <ParticlesBg variant="dark" />
        <div className="container-x flex min-h-[560px] items-center pb-24 pt-14 sm:min-h-[600px] lg:pb-28">
          <div className="animate-rise max-w-3xl">
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Universities", href: "/#universities" }, { label: college.shortName }]} />
            <div className="mt-6 flex flex-wrap items-center gap-3 sm:gap-4">
              <CollegeLogo college={college} size="lg" />
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full border border-white/25 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-slate-200">{college.type}</span>
                {college.mode && <span className="rounded-full bg-gold px-3 py-1 text-xs font-semibold uppercase tracking-wider text-navy">{college.mode}</span>}
                {college.recognition && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white">
                    <BadgeCheck className="size-3.5 text-gold" aria-hidden /> {college.recognition}
                  </span>
                )}
              </div>
            </div>
            <h1 className="mt-5 font-display text-4xl font-bold leading-tight text-white [text-shadow:0_2px_16px_rgb(0_0_0/0.35)] sm:text-5xl lg:text-6xl">{college.name}</h1>
            <p className="mt-3 flex items-center gap-2 text-slate-200">
              <MapPin className="size-5 text-gold" aria-hidden /> {college.location}
            </p>
            <HeroCaption items={heroCaptions} className="mt-6" />
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#enquiry" className="btn-gold px-6 text-base">Enquire Now <ArrowRight className="size-5" aria-hidden /></a>
              <a href={college.hasFees ? "#fees" : "#courses"} className="btn-ghost-light px-6 text-base">{college.hasFees ? "View Fees" : "View Courses"}</a>
            </div>
            <ul className="mt-8 flex flex-wrap gap-2">
              {college.categories.map((c) => (
                <li key={c} className="rounded-full bg-white/10 px-3 py-1.5 text-sm text-white">{categoryById(c).name}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* In-page navigation */}
      <nav aria-label="On this page" className="sticky top-[4.5rem] z-30 border-b border-line bg-white/95 backdrop-blur md:top-[6.75rem]">
        <ul className="container-x flex gap-1 overflow-x-auto py-2 text-sm font-medium [scrollbar-width:none]">
          {[["about", "About"], ["campus", "Campus"], ["courses", "Courses"], ["fees", "Fees"], ["apply", "Apply"], ["admission", "Admission"], ["highlights", "Highlights"], ["faq", "FAQ"]].map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} className="block whitespace-nowrap rounded-md px-3 py-2 text-muted hover:bg-surface hover:text-royal">{label}</a>
            </li>
          ))}
        </ul>
      </nav>

      {/* B. About */}
      <section id="about" className="section scroll-mt-40 relative isolate overflow-hidden bg-tint">
        <Aurora />
        <ParticlesBg />
        <div className="container-x grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div data-reveal="left" className="flex flex-col">
            <SectionHeading align="left" eyebrow="About the institution" title={`About ${college.shortName}`} />
            {college.sample && (
              <p className="mt-5 flex gap-2 rounded-lg border border-gold/40 bg-gold-50 px-4 py-3 text-sm text-ink">
                <Info className="mt-0.5 size-4 shrink-0 text-gold-600" aria-hidden /> Sample profile — this institution is placeholder content and will be replaced with verified information.
              </p>
            )}
            <div className="mt-6 space-y-4 text-muted">
              {college.overview.map((p) => <p key={p}>{p}</p>)}
            </div>
            {college.history && (
              <>
                <h3 className="mt-10 text-xl font-semibold text-navy">History & background</h3>
                <p className="mt-3 text-muted">{college.history}</p>
              </>
            )}
            {college.infrastructure && (
              <>
                <h3 className="mt-10 text-xl font-semibold text-navy">Infrastructure</h3>
                <p className="mt-3 text-muted">{college.infrastructure}</p>
              </>
            )}
            <dl className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                { Icon: MapPin, k: "Location", v: college.location },
                { Icon: GraduationCap, k: "Programmes", v: `${college.courses.length} programmes` },
                { Icon: IndianRupee, k: college.hasFees ? "Fees from" : "Fees", v: college.hasFees ? `${inr(college.minSemesterFee!)} / semester` : "On request" },
              ].map((x) => (
                <div key={x.k} className="flex items-center gap-3 rounded-xl border border-line bg-white px-4 py-3 shadow-sm">
                  <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-gold-50 text-gold-600"><x.Icon className="size-5" aria-hidden /></span>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-muted">{x.k}</dt>
                    <dd className="mt-0.5 font-semibold text-navy">{x.v}</dd>
                  </div>
                </div>
              ))}
            </dl>

            {/* Popular programmes at this university */}
            {popular.length > 0 && (
              <div className="mt-10">
                <div className="flex items-end justify-between gap-4">
                  <h3 className="text-xl font-semibold text-navy">Popular programmes at {college.shortName}</h3>
                  <a href="#courses" className="shrink-0 text-sm font-semibold text-royal hover:underline">View all →</a>
                </div>
                <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                  {popular.map(({ c, slug }) => (
                    <li key={c.id}>
                      <Link href={programmeHref(college.slug, c.id)} className="card card-hover group flex items-center gap-4 overflow-hidden p-2 pr-4">
                        <span className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl">
                          <Image src={imageUrl(PH.list("popular")[courseIdx(c.id)])} alt="" fill sizes="96px" className="object-cover transition-transform duration-500 group-hover:scale-110" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block font-display text-lg font-bold text-navy">Online {c.short}</span>
                          <span className="block text-xs text-muted">{c.duration}</span>
                          <span className="mt-1 block text-sm font-semibold text-royal">{c.fees?.semester ? `From ${inr(c.fees.semester)} / sem` : "Fees on request"}</span>
                        </span>
                        <ArrowRight className="size-4 shrink-0 text-royal transition-transform group-hover:translate-x-1" aria-hidden />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

          </div>
          <aside data-reveal="right" className="grid content-start gap-6">
            <div className="card group overflow-hidden">
              <div className="relative h-32 overflow-hidden">
                  <Image src={imageUrl(PH.one("keyHighlightsHeader"))} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-linear-to-t from-navy/70 via-navy/10 to-transparent" aria-hidden />
                </div>
              <div className="p-6">
              <h3 className="text-lg font-semibold text-navy">Key highlights</h3>
              <ul className="mt-4 grid gap-2.5">
                {college.highlights.map((h, i) => {
                  const { Icon } = highlightVisual(h, i);
                  const img = imageUrl(PH.list("keyHighlights")[i]);
                  return (
                    <li key={h} className="group/h flex items-center gap-3.5 rounded-xl border border-line bg-surface/60 p-2 pr-3 text-sm transition-colors hover:border-gold/60 hover:bg-gold-50/60">
                      <span className="relative h-14 w-18 shrink-0 overflow-hidden rounded-lg">
                        <Image src={img} alt="" fill sizes="72px" className="object-cover transition-transform duration-500 group-hover/h:scale-110" />
                        <span className="absolute bottom-1 right-1 grid size-5 place-items-center rounded-md bg-gold text-navy shadow"><Icon className="size-3" aria-hidden /></span>
                      </span>
                      <span className="font-medium text-ink">{h}</span>
                    </li>
                  );
                })}
              </ul>
              </div>
            </div>
            {college.facilities.length > 0 && (
            <div className="card group overflow-hidden">
              <div className="relative h-32 overflow-hidden">
                  <Image src={imageUrl(PH.one("facilitiesHeader"))} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-linear-to-t from-navy/70 via-navy/10 to-transparent" aria-hidden />
                </div>
              <div className="p-6">
              <h3 className="text-lg font-semibold text-navy">Facilities</h3>
              <ul className="mt-4 grid grid-cols-2 gap-3">
                {college.facilities.map((f) => {
                  const { Icon, label } = facilityInfo[f];
                  return (
                    <li key={f} className="flex items-center gap-2.5 rounded-lg bg-surface px-3 py-2.5 text-sm">
                      <Icon className="size-4 shrink-0 text-royal" aria-hidden /> {label}
                    </li>
                  );
                })}
              </ul>
              </div>
            </div>
            )}
          </aside>
        </div>
      </section>

      {college.slug === "cu-online" && <CuDegreeSample />}
      {college.slug === "cu-online" && <HarvardCertificate />}

      {/* Campus photos */}
      <section id="campus" className="section scroll-mt-40 relative isolate overflow-hidden bg-tint-warm">
        <Aurora flip />
        <ParticlesBg />
        <div className="container-x">
          <div data-reveal>
            <SectionHeading eyebrow="Campus" title={`Life at ${college.shortName}`} text={college.sample ? "Representative campus photos — this is a sample profile." : `A look around the ${college.name} campus.`} />
          </div>
          <div className="mt-10">
            <CampusGallery photos={college.campus} name={college.shortName} />
          </div>
        </div>
      </section>

      {/* C. Courses */}
      <section id="courses" className="section scroll-mt-40 relative isolate overflow-hidden bg-tint">
        <Aurora />
        <ParticlesBg />
        <div className="container-x">
          <div data-reveal>
          <SectionHeading eyebrow="Courses & programmes" title={`Programmes at ${college.shortName}`} text={`${college.courses.length} programmes available. Contact us for the latest seat availability and fees.`} />
          </div>
          {levels.map((level) => (
            <div key={level} className="mt-12">
              <h3 className="flex items-center gap-2 text-xl font-semibold text-navy">
                <GraduationCap className="size-6 text-royal" aria-hidden /> {level} Programmes
              </h3>
              <ul className="mt-5 grid gap-5 md:grid-cols-2">
                {college.courses.filter((c) => c.level === level).map((c) => {
                  const Icon = categoryIcons[c.category];
                  return (
                    <li key={c.id} data-reveal className="card card-hover group flex flex-col overflow-hidden">
                      <div className="relative h-36 overflow-hidden">
                        <Image src={imageUrl(PH.list("courses")[courseIdx(c.id)])} alt="" fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                        <div className="absolute inset-0 bg-linear-to-t from-navy/80 via-navy/20 to-transparent" aria-hidden />
                        <p className="absolute bottom-3 left-5 font-display text-2xl font-bold text-white">{c.short}</p>
                        {c.fees?.ebd && <span className="absolute right-3 top-3 rounded-full bg-gold px-2.5 py-1 text-xs font-bold text-navy">Early bird discount</span>}
                      </div>
                      <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-start gap-4">
                        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-royal-50 text-royal">
                          <Icon className="size-5" aria-hidden />
                        </span>
                        <div className="min-w-0">
                          <h4 className="text-lg font-semibold leading-snug text-navy">
                            {programmeSlugFor(c.id) && hasProgrammePages(college.slug) ? <Link href={`/universities/${college.slug}/programmes/${programmeSlugFor(c.id)}`} className="hover:text-royal hover:underline">{c.name}</Link> : c.name}
                          </h4>
                          <p className="mt-0.5 text-sm text-muted">{c.degree}</p>
                        </div>
                      </div>
                      <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-x-4">
                        <dt className="flex items-center gap-1.5 font-medium text-ink"><Clock className="size-4 text-muted" aria-hidden /> Duration</dt>
                        <dd className="text-muted">{c.duration}</dd>
                        <dt className="flex items-center gap-1.5 font-medium text-ink"><FileText className="size-4 text-muted" aria-hidden /> Eligibility</dt>
                        <dd className="text-muted">{c.eligibility}</dd>
                        {c.specialisations?.length ? (
                          <>
                            <dt className="flex items-center gap-1.5 font-medium text-ink"><Sparkles className="size-4 text-muted" aria-hidden /> Specialisations</dt>
                            <dd>
                              <ul className="flex flex-wrap gap-1.5">
                                {c.specialisations.map((s) => <li key={s} className="rounded-md bg-surface px-2 py-1 text-xs text-ink">{s}</li>)}
                              </ul>
                            </dd>
                          </>
                        ) : null}
                        {c.info && (
                          <>
                            <dt className="font-medium text-ink">Note</dt>
                            <dd className="text-muted">{c.info}</dd>
                          </>
                        )}
                      </dl>
                      <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-6">
                        {c.fees?.total ? (
                          <p className="text-sm text-muted">
                            Total fee{" "}
                            <span className="block font-display text-xl font-bold text-navy">
                              {inr(c.fees.ebd?.total ?? c.fees.total)}
                              {c.fees.ebd && <span className="ml-2 align-middle text-sm font-normal text-slate-400 line-through">{inr(c.fees.total)}</span>}
                            </span>
                            {c.fees.ebd && <span className="text-xs text-success">with Early Bird Discount</span>}
                          </p>
                        ) : (
                          <p className="text-sm text-muted">Fee on request</p>
                        )}
                        {programmeSlugFor(c.id) && hasProgrammePages(college.slug) && (
                          <Link href={`/universities/${college.slug}/programmes/${programmeSlugFor(c.id)}`} className="btn-outline min-h-10 px-4 py-2 text-xs">Programme details & syllabus</Link>
                        )}
                        <a href="#enquiry" className="inline-flex items-center gap-1.5 text-sm font-semibold text-royal hover:underline">
                          Enquire about this course <ArrowRight className="size-4" aria-hidden />
                        </a>
                      </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Fee structure */}
      <section id="fees" className="section scroll-mt-40 relative isolate overflow-hidden bg-tint-warm">
        <Aurora flip />
        <ParticlesBg />
        <div className="container-x">
          <div data-reveal>
          <SectionHeading
            eyebrow="Fee structure"
            title={`${college.shortName} fees`}
            text={college.hasFees ? "Programme-wise fees with semester, annual and lump-sum payment options." : undefined}
          />
          </div>
          <div className="mt-12" data-reveal>
            <FeeStructure college={college} photos={PH.list("fees")} />
          </div>
        </div>
      </section>

      {/* Apply: enquiry form */}
      <section id="apply" className="section relative isolate scroll-mt-40 overflow-hidden bg-navy">
        <Image src={imageUrl(PH.one("applyBg"))} alt="" fill sizes="100vw" className="-z-20 object-cover opacity-35" />
        <div className="absolute inset-0 -z-10 bg-linear-to-br from-navy via-navy/90 to-royal/50" aria-hidden />
        <ParticlesBg variant="dark" />
        <div className="container-x grid items-center gap-12 lg:grid-cols-[1fr_1.05fr]">
          <div data-reveal="left">
            <p className="eyebrow text-gold"><span className="h-px w-6 bg-gold" aria-hidden /> Admissions open</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-5xl">Apply to {college.shortName}</h2>
            <p className="mt-5 text-lg text-slate-300">Get the latest fees, eligibility check and step-by-step admission help — free, from a {site.name} counsellor.</p>
            <ul className="mt-8 grid gap-3">
              {[
                { img: imageUrl(PH.list("applyTiles")[0]), t: "Choose the right programme", d: `${college.courses.length} programmes to compare` },
                { img: imageUrl(PH.list("applyTiles")[1]), t: college.hasFees ? `Fees from ${inr(college.minSemesterFee!)} / semester` : "Get the latest fee structure", d: college.hasEbd ? "Early bird discount available" : "Semester, annual or lump-sum payment" },
                { img: imageUrl(PH.list("applyTiles")[2]), t: "Free counselling, 24×7 support", d: "Call, WhatsApp or email — any time" },
              ].map((x, i) => (
                <li key={x.t} data-reveal style={{ "--reveal-delay": `${i * 90}ms` } as React.CSSProperties} className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/5 p-3 pr-4 backdrop-blur">
                  <span className="relative h-14 w-18 shrink-0 overflow-hidden rounded-xl">
                    <Image src={x.img} alt="" fill sizes="72px" className="object-cover" />
                  </span>
                  <span>
                    <span className="block font-semibold text-white">{x.t}</span>
                    <span className="block text-xs text-slate-300">{x.d}</span>
                  </span>
                </li>
              ))}
            </ul>
            <a href={site.contact.phoneHref} className="mt-8 inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white">
              <Phone className="size-4 text-gold" aria-hidden /> Prefer to talk? Call <strong className="text-white">{site.contact.phone}</strong>
            </a>
          </div>
          <div data-reveal="right" className="relative">
            <div className="animate-float absolute -left-4 -top-5 z-10 hidden items-center gap-2 rounded-full bg-gold px-4 py-2 text-sm font-semibold text-navy shadow-lg sm:flex">
              <BadgeCheck className="size-4" aria-hidden /> Free admission guidance
            </div>
            <AdmissionEnquiryForm defaultCollege={college.slug} title={`Enquire about ${college.shortName}`} subtitle="Get course details, eligibility and admission guidance." />
          </div>
        </div>
      </section>

      {/* D. Admission info */}
      <section id="admission" className="section scroll-mt-40 relative isolate overflow-hidden bg-tint">
        <Aurora />
        <ParticlesBg />
        <div className="container-x">
          <div data-reveal>
            <SectionHeading eyebrow="Admission information" title="How to get admission" />
          </div>
          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {college.admission.process.map((s, i) => (
              <li key={s.title} data-reveal style={{ "--reveal-delay": `${i * 100}ms` } as React.CSSProperties} className="card card-hover group relative overflow-hidden">
                <div className="relative h-32 overflow-hidden">
                  <Image src={imageUrl(PH.list("steps")[i])} alt="" fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-linear-to-t from-navy/60 to-transparent" aria-hidden />
                </div>
                <span className="absolute left-5 top-[108px] grid size-10 place-items-center rounded-full bg-gold font-display font-bold text-navy shadow-lg ring-4 ring-white">{i + 1}</span>
                <div className="p-6 pt-8">
                  <h3 className="font-semibold text-navy">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div data-reveal className="mt-8 grid gap-5 lg:grid-cols-3">
            <InfoList image={imageUrl(PH.list("infoLists")[0])} title="Eligibility requirements" items={college.admission.eligibility} />
            <InfoList image={imageUrl(PH.list("infoLists")[1])} title="Important information" items={college.admission.important} />
            <InfoList image={imageUrl(PH.list("infoLists")[2])} title="Required documents" items={college.admission.documents} />
          </div>
        </div>
      </section>

      {/* E. Highlights */}
      <section id="highlights" className="section relative isolate scroll-mt-40 overflow-hidden bg-navy">
        <Image src={imageUrl(PH.one("highlightsBg"))} alt="" fill sizes="100vw" className="-z-20 object-cover opacity-30" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-navy via-navy/90 to-navy/70" aria-hidden />
        <ParticlesBg variant="dark" />
        <div className="container-x">
          <div data-reveal>
            <SectionHeading light eyebrow="University highlights" title={`Why consider ${college.shortName}?`} />
          </div>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {highlightCards.map(({ img, Icon, title, text }, i) => (
              <li key={title} data-reveal style={{ "--reveal-delay": `${i * 100}ms` } as React.CSSProperties} className="group relative overflow-hidden rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md">
                <div className="relative h-28 overflow-hidden">
                  <Image src={imageUrl(PH.list("highlightCards")[i] ?? "1682962232755-f1d051ddb638")} alt="" fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-linear-to-t from-navy/80 to-transparent" aria-hidden />
                </div>
                <span className="absolute left-5 top-[92px] grid size-10 place-items-center rounded-xl bg-gold text-navy shadow-lg"><Icon className="size-5" aria-hidden /></span>
                <div className="p-6 pt-8">
                  <h3 className="font-semibold text-white">{title}</h3>
                  <p className="mt-2 text-sm text-slate-300">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* F. Enquiry CTA + H. FAQ */}
      <section id="faq" className="section scroll-mt-40 relative isolate overflow-hidden bg-tint-warm">
        <Aurora flip />
        <ParticlesBg />
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div data-reveal="left">
            <SectionHeading align="left" eyebrow="FAQ" title="Frequently asked questions" />
            <div className="mt-8">
              <FaqList items={college.faqs} />
            </div>
          </div>
          <div data-reveal="right" className="lg:sticky lg:top-44 lg:self-start">
            <div className="mb-6 rounded-2xl bg-gold-50 p-6">
              <h2 className="font-display text-2xl font-bold">Ready to apply to {college.shortName}?</h2>
              <p className="mt-2 text-muted">Submit your enquiry and get personalised admission guidance — or call us directly.</p>
              <a href={site.contact.phoneHref} className="mt-4 inline-flex items-center gap-2 font-semibold text-navy hover:text-royal">
                <Phone className="size-4" aria-hidden /> {site.contact.phone}
              </a>
            </div>
            <div className="card group overflow-hidden">
              <div className="relative h-56 overflow-hidden">
                <Image src={imageUrl(PH.one("faqCard"))} alt={`${college.shortName} campus`} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-linear-to-t from-navy/80 to-transparent" aria-hidden />
                <p className="absolute bottom-4 left-5 right-5 font-display text-2xl font-bold text-white">Start your application today</p>
              </div>
              <div className="flex flex-col gap-3 p-6 sm:flex-row">
                <a href="#enquiry" className="btn-gold flex-1">Enquire Now <ArrowRight className="size-4" aria-hidden /></a>
                <a href={`https://wa.me/${site.contact.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer" className="btn-outline flex-1">WhatsApp Us</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DigiLocker */}
      <DigiLockerBand university={college.shortName} bg={PH.one("digilockerBg")} />

      {/* Our alumni work at */}
      <AlumniLogos text={`Learners from ${college.shortName} and our other partner universities work with leading companies in India and abroad.`} />

      {/* G. Related universities */}
      <section className="section relative isolate overflow-hidden bg-tint-warm">
        <Aurora flip />
        <ParticlesBg />
        <div className="container-x">
          <div data-reveal>
            <SectionHeading eyebrow="Explore more" title="Related universities" />
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((c, i) => (
              <div key={c.slug} data-reveal style={{ "--reveal-delay": `${i * 100}ms` } as React.CSSProperties}>
                <CollegeCard college={c} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/** Picks a photo and icon that match a highlight line. */
function highlightVisual(text: string, i: number) {
  const t = text.toLowerCase();
  if (/hiring|placement/.test(t)) return { img: imageUrl("1770627016447-cb9d29ed0398"), Icon: Building2 };
  if (/scholarship/.test(t)) return { img: imageUrl("1501504905252-473c47e087f8"), Icon: GraduationCap };
  if (/emi|book your seat/.test(t)) return { img: imageUrl("1434030216411-0b793f4b4173"), Icon: Wallet };
  if (/on-demand|on demand/.test(t)) return { img: imageUrl("1434030216411-0b793f4b4173"), Icon: CalendarCheck };
  if (/naac|ugc|accredit|entitled|recogni/.test(t)) return { img: imageUrl("1790339611806-1f50a1c443a6"), Icon: BadgeCheck };
  if (/microsoft|pwc|certif|harvard|capm/.test(t)) return { img: imageUrl("1654262609484-76d1a8f3b016"), Icon: Award };
  if (/discount|ebd|early bird/.test(t)) return { img: imageUrl("1501504905252-473c47e087f8"), Icon: Percent };
  if (/fee|₹|semester/.test(t) && /from/.test(t)) return { img: cardImage("fees"), Icon: IndianRupee };
  if (/pay|annual|lump/.test(t)) return { img: imageUrl("1434030216411-0b793f4b4173"), Icon: Wallet };
  if (/programme|program|course|ug|pg|diploma/.test(t)) return { img: imageUrl("1682962232755-f1d051ddb638"), Icon: GraduationCap };
  if (/guidance|counsel|support|help/.test(t)) return { img: imageUrl("1770627016447-cb9d29ed0398"), Icon: Headphones };
  if (/exam|weekend/.test(t)) return { img: imageUrl("1757877151735-e48f41c26393"), Icon: CalendarCheck };
  const pool = ["1675664534136-51375fb40129", "1637589316488-6d4c41b335cd", "1635246550194-11af93a2763f"];
  return { img: imageUrl(pool[i % pool.length]), Icon: CheckCircle2 };
}

function InfoList({ title, items, image }: { title: string; items: string[]; image: string }) {
  return (
    <div className="card group overflow-hidden">
      <div className="relative h-32 overflow-hidden">
        <Image src={image} alt="" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-linear-to-t from-navy/80 to-transparent" aria-hidden />
        <h3 className="absolute bottom-3 left-6 text-lg font-semibold text-white">{title}</h3>
      </div>
      <div className="p-6">
      <ul className="grid gap-2.5">
        {items.map((i) => (
          <li key={i} className="flex gap-2.5 text-sm text-muted">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-royal" aria-hidden /> {i}
          </li>
        ))}
      </ul>
      </div>
    </div>
  );
}
