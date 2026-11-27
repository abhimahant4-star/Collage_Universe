import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, BadgeCheck, BookOpen, Building2, CheckCircle2, Clock, FileText, GraduationCap, IndianRupee, Info, LifeBuoy, MapPin, MonitorPlay, Phone, Sparkles } from "lucide-react";
import AdmissionEnquiryForm from "@/components/AdmissionEnquiryForm";
import CollegeCard from "@/components/CollegeCard";
import FeeStructure from "@/components/FeeStructure";
import { inr } from "@/lib/format";
import { Breadcrumbs, CollegeLogo, FaqList, SectionHeading } from "@/components/ui";
import { categoryIcons, facilityInfo } from "@/components/icons";
import { colleges, getCollege, relatedColleges } from "@/data/colleges";
import { categoryById } from "@/data/categories";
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
    alternates: { canonical: `/colleges/${college.slug}` },
    openGraph: { title, description, url: `/colleges/${college.slug}`, images: [{ url: college.image, alt: college.name }] },
  };
}

const LEVELS: ProgrammeLevel[] = ["Undergraduate", "Postgraduate", "Diploma"];

export default async function CollegePage({ params }: { params: Params }) {
  const college = getCollege((await params).slug);
  if (!college) notFound();

  const related = relatedColleges(college);
  const levels = LEVELS.filter((l) => college.courses.some((c) => c.level === l));

  const programmesCard = {
    Icon: BookOpen,
    title: "Academic Programmes",
    text: `${college.courses.length} programmes across ${college.categories.length} ${college.categories.length === 1 ? "stream" : "streams"}: ${college.categories.map((c) => categoryById(c).short).join(", ")}.`,
  };
  const highlightCards = college.sample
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
        { Icon: LifeBuoy, title: "Admission Support", text: "Free guidance from our advisors on eligibility, documents and the application process." },
      ];

  return (
    <>
      {/* A. Hero */}
      <section className="relative isolate overflow-hidden bg-navy">
        <Image src={college.image} alt="" fill priority sizes="100vw" className="-z-10 object-cover opacity-35" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-navy via-navy/90 to-navy/55" aria-hidden />
        <div className="container-x grid gap-10 py-12 sm:py-16 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:py-20">
          <div className="animate-rise">
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Colleges", href: "/colleges" }, { label: college.shortName }]} />
            <div className="mt-6 flex items-center gap-4">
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
            <h1 className="mt-5 font-display text-4xl font-bold leading-tight text-white sm:text-5xl">{college.name}</h1>
            <p className="mt-3 flex items-center gap-2 text-slate-200">
              <MapPin className="size-5 text-gold" aria-hidden /> {college.location}
            </p>
            <p className="mt-5 max-w-xl text-lg text-slate-300">{college.intro}</p>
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
          <div className="animate-rise [animation-delay:120ms]">
            <AdmissionEnquiryForm
              compact
              defaultCollege={college.slug}
              title={`Enquire about ${college.shortName}`}
              subtitle="Get course details, eligibility and admission guidance."
            />
          </div>
        </div>
      </section>

      {/* In-page navigation */}
      <nav aria-label="On this page" className="sticky top-[4.5rem] z-30 border-b border-line bg-white/95 backdrop-blur md:top-[6.75rem]">
        <ul className="container-x flex gap-1 overflow-x-auto py-2 text-sm font-medium [scrollbar-width:none]">
          {[["about", "About"], ["courses", "Courses"], ["fees", "Fees"], ["admission", "Admission"], ["highlights", "Highlights"], ["faq", "FAQ"]].map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} className="block whitespace-nowrap rounded-md px-3 py-2 text-muted hover:bg-surface hover:text-royal">{label}</a>
            </li>
          ))}
        </ul>
      </nav>

      {/* B. About */}
      <section id="about" className="section scroll-mt-40">
        <div className="container-x grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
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
                { k: "Location", v: college.location },
                { k: "Programmes", v: `${college.courses.length} programmes` },
                { k: college.hasFees ? "Fees from" : "Fees", v: college.hasFees ? `${inr(college.minSemesterFee!)} / semester` : "On request" },
              ].map((x) => (
                <div key={x.k} className="rounded-xl border border-line bg-white px-4 py-3">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted">{x.k}</dt>
                  <dd className="mt-1 font-semibold text-navy">{x.v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <aside className="grid content-start gap-6">
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-navy">Key highlights</h3>
              <ul className="mt-4 grid gap-3">
                {college.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-sm">
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-success" aria-hidden /> {h}
                  </li>
                ))}
              </ul>
            </div>
            {college.facilities.length > 0 && (
            <div className="card p-6">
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
            )}
          </aside>
        </div>
      </section>

      {/* C. Courses */}
      <section id="courses" className="section scroll-mt-40 bg-white">
        <div className="container-x">
          <SectionHeading eyebrow="Courses & programmes" title={`Programmes at ${college.shortName}`} text={`${college.courses.length} programmes available. Contact us for the latest seat availability and fees.`} />
          {levels.map((level) => (
            <div key={level} className="mt-12">
              <h3 className="flex items-center gap-2 text-xl font-semibold text-navy">
                <GraduationCap className="size-6 text-royal" aria-hidden /> {level} Programmes
              </h3>
              <ul className="mt-5 grid gap-5 md:grid-cols-2">
                {college.courses.filter((c) => c.level === level).map((c) => {
                  const Icon = categoryIcons[c.category];
                  return (
                    <li key={c.id} className="card flex flex-col p-6">
                      <div className="flex items-start gap-4">
                        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-royal-50 text-royal">
                          <Icon className="size-5" aria-hidden />
                        </span>
                        <div className="min-w-0">
                          <h4 className="text-lg font-semibold leading-snug text-navy">{c.name}</h4>
                          <p className="mt-0.5 text-sm text-muted">{c.degree}</p>
                        </div>
                      </div>
                      <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-[auto_1fr] sm:gap-x-4">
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
                        <a href="#enquiry" className="inline-flex items-center gap-1.5 text-sm font-semibold text-royal hover:underline">
                          Enquire about this course <ArrowRight className="size-4" aria-hidden />
                        </a>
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
      <section id="fees" className="section scroll-mt-40">
        <div className="container-x">
          <SectionHeading
            eyebrow="Fee structure"
            title={`${college.shortName} fees`}
            text={college.hasFees ? "Programme-wise fees with semester, annual and lump-sum payment options." : undefined}
          />
          <div className="mt-12">
            <FeeStructure college={college} />
          </div>
        </div>
      </section>

      {/* D. Admission info */}
      <section id="admission" className="section scroll-mt-40 bg-white">
        <div className="container-x">
          <SectionHeading eyebrow="Admission information" title="How to get admission" />
          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {college.admission.process.map((s, i) => (
              <li key={s.title} className="card p-6">
                <span className="grid size-10 place-items-center rounded-full bg-gold font-display font-bold text-navy">{i + 1}</span>
                <h3 className="mt-4 font-semibold text-navy">{s.title}</h3>
                <p className="mt-2 text-sm text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            <InfoList title="Eligibility requirements" items={college.admission.eligibility} />
            <InfoList title="Important information" items={college.admission.important} />
            <InfoList title="Required documents" items={college.admission.documents} />
          </div>
        </div>
      </section>

      {/* E. Highlights */}
      <section id="highlights" className="section scroll-mt-40 bg-navy">
        <div className="container-x">
          <SectionHeading light eyebrow="College highlights" title={`Why consider ${college.shortName}?`} />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {highlightCards.map(({ Icon, title, text }) => (
              <li key={title} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <Icon className="size-7 text-gold" aria-hidden />
                <h3 className="mt-4 font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm text-slate-300">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* F. Enquiry CTA + H. FAQ */}
      <section id="faq" className="section scroll-mt-40">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading align="left" eyebrow="FAQ" title="Frequently asked questions" />
            <div className="mt-8">
              <FaqList items={college.faqs} />
            </div>
          </div>
          <div className="lg:sticky lg:top-44 lg:self-start">
            <div className="mb-6 rounded-2xl bg-gold-50 p-6">
              <h2 className="font-display text-2xl font-bold">Ready to apply to {college.shortName}?</h2>
              <p className="mt-2 text-muted">Submit your enquiry and get personalised admission guidance — or call us directly.</p>
              <a href={site.contact.phoneHref} className="mt-4 inline-flex items-center gap-2 font-semibold text-navy hover:text-royal">
                <Phone className="size-4" aria-hidden /> {site.contact.phone}
              </a>
            </div>
            <AdmissionEnquiryForm id="enquiry-bottom" defaultCollege={college.slug} title="Admission Enquiry" />
          </div>
        </div>
      </section>

      {/* G. Related colleges */}
      <section className="section bg-white">
        <div className="container-x">
          <SectionHeading eyebrow="Explore more" title="Related colleges" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((c) => <CollegeCard key={c.slug} college={c} />)}
          </div>
        </div>
      </section>
    </>
  );
}

function InfoList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="card p-6">
      <h3 className="text-lg font-semibold text-navy">{title}</h3>
      <ul className="mt-4 grid gap-2.5">
        {items.map((i) => (
          <li key={i} className="flex gap-2.5 text-sm text-muted">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-royal" aria-hidden /> {i}
          </li>
        ))}
      </ul>
    </div>
  );
}
