import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  Award,
  BadgeCheck,
  CalendarCheck,
  Headphones,
  Percent,
  Wallet,
  BookOpen,
  Building2,
  CheckCircle2,
  GraduationCap,
  IndianRupee,
  Info,
  LifeBuoy,
  MonitorPlay,
  Sparkles,
} from "lucide-react";
import CourseCarousel, { type CourseCard } from "@/components/CourseCarousel";
import CollegeCard from "@/components/CollegeCard";
import FeeStructure from "@/components/FeeStructure";
import CampusGallery from "@/components/CampusGallery";
import AdmissionSection from "@/components/university/AdmissionSection";
import ApplySection from "@/components/university/ApplySection";
import FaqSection from "@/components/university/FaqSection";
import AboutPhotos from "@/components/university/AboutPhotos";
import WhySection, { reasonIcon, type Reason } from "@/components/university/WhySection";
import SectionNav from "@/components/university/SectionNav";
import UniversityHero, { lookFor } from "@/components/university/UniversityHero";
import DigiLockerBand from "@/components/DigiLockerBand";
import HarvardCertificate from "@/components/HarvardCertificate";
import CuDegreeSample from "@/components/CuDegreeSample";
import CuNumbers from "@/components/CuNumbers";
import AlumniLogos from "@/components/AlumniLogos";
import Aurora from "@/components/Aurora";
import { inr } from "@/lib/format";
import { SectionHeading } from "@/components/ui";
import { facilityInfo } from "@/components/icons";
import { colleges, getCollege, imageUrl, relatedColleges } from "@/data/colleges";
import { categoryById } from "@/data/categories";
import { hasProgrammePages, programmeSlugFor } from "@/data/programmes";
import { photosFor } from "@/data/photoPlan";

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


export default async function CollegePage({ params }: { params: Params }) {
  const college = getCollege((await params).slug);
  if (!college) notFound();
  const PH = photosFor(`uni:${college.slug}`);
  const look = lookFor(college);
  const courseIdx = (id: string) => college.courses.findIndex((c) => c.id === id);

  const related = relatedColleges(college);

  const courseCards: CourseCard[] = college.courses.map((c) => {
    const page = hasProgrammePages(college.slug) && programmeSlugFor(c.id);
    return {
      id: c.id,
      href: page ? `/universities/${college.slug}/programmes/${page}` : college.hasFees ? "#fees" : "#enquiry",
      hrefLabel: page ? "View Program" : college.hasFees ? "View Fees" : "Get Details",
      title: college.sample ? c.short : `Online ${c.short}`,
      name: c.name,
      level: c.level,
      duration: c.duration,
      image: imageUrl(PH.list("courses")[courseIdx(c.id)]),
      fee: c.fees?.total ? { value: inr(c.fees.ebd?.total ?? c.fees.total), old: c.fees.ebd && inr(c.fees.total), note: "total" } : undefined,
      offer: c.fees?.ebd ? "Fee shown with early bird discount" : undefined,
      universities: [{ slug: college.slug, name: college.shortName, logo: college.logo }],
      details: [
        { label: "Eligibility", text: c.eligibility },
        ...(c.specialisations?.length ? [{ label: "Specialisations", text: c.specialisations.join(", ") }] : []),
        ...(c.info ? [{ label: "Note", text: c.info }] : []),
      ],
    };
  });

  const programmesCard = {
    Icon: BookOpen,
    title: "Academic Programmes",
    text: `${college.courses.length} programmes across ${college.categories.length} ${college.categories.length === 1 ? "stream" : "streams"}: ${college.categories.map((c) => categoryById(c).short).join(", ")}.`,
  };
  const reasons: Reason[] = college.whyCards?.length
    ? college.whyCards.map((w) => ({ Icon: reasonIcon(w.title), title: w.title, text: w.text }))
    : college.sample
    ? [
        { Icon: Building2, title: "Campus Facilities", text: `${college.facilities.length} facilities including ${college.facilities.slice(0, 3).map((f) => facilityInfo[f].label.toLowerCase()).join(", ")}.` },
        programmesCard,
        { Icon: Sparkles, title: "Infrastructure", text: college.highlights[1] ?? college.highlights[0] },
        { Icon: LifeBuoy, title: "Student Support", text: college.highlights[3] ?? "Academic mentoring and admission support for every student." },
      ]
    : [
        programmesCard,
        {
          Icon: IndianRupee,
          title: "Flexible Fee Payment",
          text: college.hasFees
            ? `Fees from ${inr(college.minSemesterFee!)} per semester, payable per semester, annually or as a lump sum${college.hasEbd ? ", with Early Bird Discount" : ""}.`
            : "Submit an enquiry to receive the latest programme-wise fee structure.",
        },
        college.recognition
          ? { Icon: BadgeCheck, title: "Recognition", text: `${college.recognition} — as stated by the university.` }
          : { Icon: MonitorPlay, title: "Learning Mode", text: college.mode === "Online" ? "Programmes offered in online mode, so you can study from anywhere." : "Contact us for details of the learning mode." },
        { Icon: LifeBuoy, title: "Admission Support", text: "Free guidance from our counsellors on eligibility, documents and the application process." },
      ];

  return (
    <>
      <UniversityHero college={college} />

      <SectionNav name={college.shortName} />

      {/* About */}
      <section id="about" className="section scroll-mt-14 bg-white">
        <div className="container-x grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
          <div data-reveal="left" className="flex flex-col">
            <SectionHeading align="left" eyebrow="About the institution" title={`About ${college.shortName}`} />
            {college.sample && (
              <p className="mt-5 flex gap-2 rounded-lg border border-gold/40 bg-gold-50 px-4 py-3 text-sm text-ink">
                <Info className="mt-0.5 size-4 shrink-0 text-gold-600" aria-hidden /> Sample profile — this institution is placeholder content and will be replaced with verified information.
              </p>
            )}
            <div className="mt-6 space-y-4 text-muted [&>p:first-child]:border-l-4 [&>p:first-child]:border-gold [&>p:first-child]:pl-4 [&>p:first-child]:text-lg [&>p:first-child]:font-medium [&>p:first-child]:text-navy">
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
          </div>
          <aside data-reveal="right" className="grid gap-6">
            <AboutPhotos photos={look.about} count={college.courses.length} />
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
        <div className="container-x mt-12" data-reveal>
          <div className="rounded-3xl border border-line bg-tint p-5 sm:p-7">
            <h3 className="flex items-center gap-3 font-display text-2xl font-bold text-navy"><span className="h-8 w-1.5 rounded-full bg-gold" aria-hidden /> Key highlights</h3>
            <ul className="mt-5 grid gap-3 min-[420px]:grid-cols-2 sm:gap-4 lg:grid-cols-4">
              {college.highlights.map((h, i) => {
                const { Icon } = highlightVisual(h, i);
                return (
                  <li key={h} className="group flex items-center gap-3 rounded-2xl bg-white p-3.5 text-sm font-semibold leading-snug text-navy shadow-sm ring-1 ring-line transition-all duration-300 hover:-translate-y-1 hover:bg-navy hover:text-white hover:shadow-[var(--shadow-lift)] min-[420px]:max-sm:flex-col min-[420px]:max-sm:items-start min-[420px]:max-lg:[&:nth-child(odd):last-child]:col-span-2 sm:p-4 lg:[&:nth-child(4n+3):last-child]:col-span-2">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-navy text-gold shadow-md transition-colors duration-300 group-hover:bg-gold group-hover:text-navy"><Icon className="size-5" aria-hidden /></span>
                    {h}
                  </li>
                );
              })}
            </ul>
          </div>
          {college.slug === "cu-online" && <CuNumbers className="mt-12" />}
        </div>
      </section>

      <WhySection name={college.shortName} reasons={reasons} />

      {/* Courses */}
      <section id="courses" className="section scroll-mt-14 relative isolate overflow-hidden bg-white">
        <div className="absolute inset-x-0 bottom-80 top-0 -z-10 overflow-hidden bg-navy" aria-hidden>
          <Image src={college.campus.at(-1)?.src ?? college.image} alt="" fill sizes="100vw" className="object-cover opacity-25 grayscale" />
          <div className="absolute inset-0 bg-linear-to-b from-navy via-navy/60 to-navy/80" />
        </div>
        <div className="container-x" data-reveal>
          <SectionHeading light eyebrow="Courses & programmes" title={`Programmes at ${college.shortName}`} text={`${college.courses.length} programmes available. Contact us for the latest seat availability and fees.`} />
        </div>
        <div className="mt-8">
          <CourseCarousel courses={courseCards} />
        </div>
      </section>

      {/* Fee structure */}
      <section id="fees" className="section scroll-mt-14 bg-white">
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

      <div id="your-degree" className="scroll-mt-14">
        {/* The degree you receive */}
        {college.slug === "cu-online" && <HarvardCertificate />}
        {college.slug === "cu-online" && <CuDegreeSample />}

        {/* DigiLocker */}
        <DigiLockerBand university={college.shortName} bg={PH.one("digilockerBg")} />
      </div>

      <div id="placements" className="scroll-mt-14">
        {/* Our alumni work at */}
        <AlumniLogos text={`Learners from ${college.shortName} and our other partner universities work with leading companies in India and abroad.`} />
      </div>

      {/* Campus photos */}
      <section id="campus" className="section scroll-mt-14 bg-white">
        <div className="container-x">
          <div data-reveal>
            <SectionHeading eyebrow="Campus" title={`Life at ${college.shortName}`} text={college.sample ? "Representative campus photos — this is a sample profile." : `A look around the ${college.name} campus.`} />
          </div>
          <div className="mt-10">
            <CampusGallery photos={college.campus} name={college.shortName} />
          </div>
        </div>
      </section>

      <AdmissionSection admission={college.admission} />

      <ApplySection college={college} />

      <FaqSection college={college} />

      {/* Related universities */}
      <section className="section relative isolate overflow-hidden bg-tint">
        <Aurora flip />
        <div className="container-x">
          <div data-reveal>
            <SectionHeading eyebrow="Explore more" title="Related universities" />
          </div>
          <div className="swipe-row swipe-tablet mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
  if (/hiring|placement/.test(t)) return { Icon: Building2 };
  if (/scholarship/.test(t)) return { Icon: GraduationCap };
  if (/emi|book your seat/.test(t)) return { Icon: Wallet };
  if (/on-demand|on demand/.test(t)) return { Icon: CalendarCheck };
  if (/naac|ugc|accredit|entitled|recogni/.test(t)) return { Icon: BadgeCheck };
  if (/microsoft|pwc|certif|harvard|capm/.test(t)) return { Icon: Award };
  if (/discount|ebd|early bird/.test(t)) return { Icon: Percent };
  if (/fee|₹|semester/.test(t) && /from/.test(t)) return { Icon: IndianRupee };
  if (/pay|annual|lump/.test(t)) return { Icon: Wallet };
  if (/programme|program|course|ug|pg|diploma/.test(t)) return { Icon: GraduationCap };
  if (/guidance|counsel|support|help/.test(t)) return { Icon: Headphones };
  if (/exam|weekend/.test(t)) return { Icon: CalendarCheck };
  return { Icon: CheckCircle2 };
}
