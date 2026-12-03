import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight, Award, BadgeCheck, BookOpen, BriefcaseBusiness, CalendarCheck, CheckCircle2, Clock, GraduationCap,
  IndianRupee, Laptop, Layers, MessagesSquare, Percent, Sparkles, FileText, Target,
} from "lucide-react";
import AdmissionEnquiryForm from "@/components/AdmissionEnquiryForm";
import ParticlesBg from "@/components/ParticlesBg";
import Aurora from "@/components/Aurora";
import { CollegeLogo, FaqList, PageHero, SectionHeading } from "@/components/ui";
import { colleges, imageUrl, type College } from "@/data/colleges";
import { courseById as getCourse } from "@/data/courses";
import { heroPhoto } from "@/data/images";
import { admissionSteps } from "@/data/content";
import { programmes, type ProgrammeContent } from "@/data/programmes";
import { cuProgrammes } from "@/data/cuProgrammes";
import { cuOverview } from "@/data/cuOverview";
import { photoFor } from "@/data/visuals";
import DigiLockerCard from "./DigiLockerCard";
import { site } from "@/data/site";
import { inr } from "@/lib/format";

const delay = (i: number, step = 90) => ({ "--reveal-delay": `${i * step}ms` }) as React.CSSProperties;
const partners = colleges.filter((c) => !c.sample);

/** Programme detail page body. With `uni`, everything is limited to that one university. */
export default function ProgrammeDetail({ p, uni }: { p: ProgrammeContent; uni?: College }) {
  const sources = uni ? [uni] : partners;
  const uniLink = (u: { slug: string }, slug: string) => `/universities/${u.slug}/programmes/${slug}`;

  const base = getCourse(p.courseIds[0]);
  // Every partner offer of every course on this page (base + variants)
  const offers = p.courseIds.flatMap((id) =>
    sources.flatMap((u) => u.courses.filter((c) => c.id === id).map((c) => ({ u, c }))),
  );
  const semFees = offers.map((o) => o.c.fees?.semester).filter((n): n is number => !!n);
  const minSem = semFees.length ? Math.min(...semFees) : undefined;
  const unis = Array.from(new Map(offers.map((o) => [o.u.slug, o.u])).values());
  const hasEbd = offers.some((o) => o.c.fees?.ebd);
  const duration = offers[0]?.c.duration ?? base.duration;
  const variantFrom = (id: string) => {
    const s = offers.filter((o) => o.c.id === id).map((o) => o.c.fees?.semester).filter((n): n is number => !!n);
    return s.length ? Math.min(...s) : undefined;
  };
  const specialisations = base.specialisations ?? [];
  const offered = p.variants?.filter((v) => offers.some((o) => o.c.id === v.courseId)) ?? [];
  const variants = offered.length > 1 ? offered : undefined;
  const title = uni ? `${p.title} — ${uni.shortName}` : p.title;
  const short = p.title.replace(/^Online /, "");
  // Chandigarh University publishes detailed programme facts — used only on CU pages
  const cu = uni?.slug === "cu-online" ? cuProgrammes[p.slug] : undefined;
  const ov = uni?.slug === "cu-online" ? cuOverview[p.slug] : undefined;
  const ref = cuProgrammes[p.slug];
  const specList = cu?.specialisations.length
    ? cu.specialisations
    : (!uni && ref?.specialisations.length ? ref.specialisations.map((x) => x.name) : specialisations).map((name) => ({ name, electives: [] as { sem: string; subjects: string[] }[] }));
  const curriculum = cu?.curriculum.length ? cu.curriculum : p.curriculum.map((c) => ({ title: c.title, credits: undefined as number | undefined, subjects: c.subjects.map((name) => ({ name, credits: undefined as number | undefined })) }));
  const totalCredits = curriculum.reduce((n, c) => n + (c.credits ?? 0), 0);
  const knowMore = (() => {
    const own = cu?.sections ?? [];
    if (own.length >= 4) return own;
    const have = new Set(own.map((x) => x.heading));
    return [...own, ...genericSections(base.level).filter((g) => !have.has(g.heading))].slice(0, 6);
  })();
  const careers = cu?.careers.length ? cu.careers.map((c) => ({ role: c.role, text: `Average salary ${c.salary}`, image: photoFor(c.role), salary: c.salary })) : p.careers.map((c) => ({ ...c, salary: undefined as string | undefined }));
  const overviewText = ov?.text ?? p.overview;
  const overviewPoints = ov?.points ?? p.points;
  const related = (uni
    ? programmes.filter((x) => x.slug !== p.slug && x.courseIds.some((id) => uni.courses.some((c) => c.id === id)))
    : programmes.filter((x) => x.slug !== p.slug && getCourse(x.courseIds[0]).category === base.category)
  ).slice(0, 3);
  const nav = [
    ["overview", "Overview"],
    ...(variants ? [["options", "Programme options"]] : []),
    ["highlights", "Highlights"],
    ...(specList.length ? [["specialisations", "Specialisations"]] : []),
    ["curriculum", "Syllabus"],
    ["fees", "Fees"],
    ["know-more", "Know more"],
    ["careers", "Careers"],
    ["admission", "Admission"],
    ["faq", "FAQ"],
  ];
  const semPool = ["1501504905252-473c47e087f8", "1675664534136-51375fb40129", "1434030216411-0b793f4b4173", "1682962232755-f1d051ddb638", "1757877151735-e48f41c26393", "1790339611806-1f50a1c443a6"];
  const stepImgs = ["1770627016447-cb9d29ed0398", "1637589316488-6d4c41b335cd", "1654063841940-76939eeb1c73", "1675664535418-959dd68004fd"];
  const StepIcons = [MessagesSquare, Sparkles, FileText, GraduationCap];

  return (
    <>
      <PageHero
        title={title}
        image={uni ? [heroPhoto(p.hero), ...uni.campus.slice(0, 2).map((c) => c.src)] : [heroPhoto(p.hero), heroPhoto(p.highlights[0].image), heroPhoto(p.highlights[1].image)]}
        captions={[
          { title: base.name + (variants ? ` & ${variants[1].label}` : "") + (uni ? ` at ${uni.shortName}` : ""), text: p.tagline },
          { title: p.highlights[0].title, text: p.highlights[0].text },
          { title: p.highlights[1].title, text: p.highlights[1].text },
        ]}
        crumbs={
          uni
            ? [{ label: "Home", href: "/" }, { label: "Universities", href: "/#universities" }, { label: uni.shortName, href: `/universities/${uni.slug}` }, { label: p.title.replace(/^Online /, "") }]
            : [{ label: "Home", href: "/" }, { label: "Programmes", href: "/programmes" }, { label: p.title.replace(/^Online /, "") }]
        }
      >
        {uni && (
          <Link href={`/universities/${uni.slug}`} className="animate-rise mt-6 inline-flex items-center gap-3 rounded-2xl bg-white/10 p-2 pr-4 text-sm font-semibold text-white backdrop-blur hover:bg-white/15">
            <CollegeLogo college={uni} size="md" /> Offered by {uni.name}
          </Link>
        )}
        <ul className="animate-rise mt-7 flex flex-wrap gap-2.5 [animation-delay:160ms]">
          {[
            { Icon: Clock, t: duration },
            { Icon: IndianRupee, t: minSem ? `From ${inr(minSem)} / semester` : "Fees on request" },
            { Icon: Laptop, t: "100% online" },
            { Icon: CalendarCheck, t: "Weekend exams" },
            { Icon: BadgeCheck, t: "UGC-entitled" },
          ].map(({ Icon, t }) => (
            <li key={t} className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-sm font-medium text-white backdrop-blur">
              <Icon className="size-4 text-gold" aria-hidden /> {t}
            </li>
          ))}
        </ul>
        <div className="animate-rise mt-8 flex flex-col gap-3 [animation-delay:220ms] sm:flex-row">
          <a href="#enquiry" className="btn-gold px-6 text-base">Apply Now <ArrowRight className="size-5" aria-hidden /></a>
          <a href="#fees" className="btn-ghost-light px-6 text-base">{uni ? "View Fees" : "Compare Fees"}</a>
        </div>
      </PageHero>

      {/* In-page navigation */}
      <nav aria-label="On this page" className="sticky top-[4.5rem] z-30 border-b border-line bg-white/95 backdrop-blur md:top-[6.75rem]">
        <ul className="container-x flex gap-1 overflow-x-auto py-2 text-sm font-semibold">
          {nav.map(([id, label]) => (
            <li key={id}><a href={`#${id}`} className="block whitespace-nowrap rounded-full px-3.5 py-2 text-muted hover:bg-surface hover:text-navy">{label}</a></li>
          ))}
        </ul>
      </nav>

      {/* Overview */}
      <section id="overview" className="section relative isolate scroll-mt-36 overflow-hidden bg-tint">
        <Aurora />
        <ParticlesBg />
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div data-reveal="left">
            <SectionHeading align="left" eyebrow="Programme overview" title={ov?.heading ?? `Your path to a recognised ${p.title.replace(/^Online /, "online ")}`} />
            <div className="mt-6 space-y-4 text-lg text-muted">{overviewText.map((t) => <p key={t}>{t}</p>)}</div>
            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {overviewPoints.map((t) => (
                <li key={t} className="flex items-start gap-2.5 font-medium text-ink"><CheckCircle2 className="mt-0.5 size-5 shrink-0 text-success" aria-hidden /> {t}</li>
              ))}
            </ul>
          </div>
          <div data-reveal="right" className="grid gap-4">
            <DigiLockerCard uni={uni} />
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="card p-5">
                <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-royal"><Target className="size-4" aria-hidden /> Minimum eligibility</p>
                <p className="mt-2 text-sm text-ink">{cu?.eligibility || base.eligibility}</p>
              </div>
              <div className="card p-5">
                <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-royal"><Layers className="size-4" aria-hidden /> At a glance</p>
                <ul className="mt-2 grid gap-1 text-sm text-ink">
                  <li><strong>Duration:</strong> {duration}</li>
                  <li><strong>Level:</strong> {base.level}</li>
                  {totalCredits > 0 && <li><strong>Credits:</strong> {totalCredits}</li>}
                  <li>{uni ? <><strong>University:</strong> {uni.shortName}</> : <><strong>Universities:</strong> {unis.length}</>}</li>
                  <li><strong>Mode:</strong> Online</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Learning in numbers (CU) */}
      {cu && cu.stats.length > 0 && (
        <section aria-label="Programme in numbers" className="relative isolate overflow-hidden bg-navy py-14">
          <Image src={imageUrl("1675664535418-959dd68004fd")} alt="" fill sizes="100vw" className="-z-20 object-cover opacity-25" />
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-navy via-navy/90 to-royal/60" aria-hidden />
          <dl className="container-x grid grid-cols-2 gap-6 lg:grid-cols-4">
            {cu.stats.map((st, i) => {
              const [num, ...rest] = st.split(" ");
              const Icon = [Layers, Laptop, MessagesSquare, BriefcaseBusiness][i % 4];
              return (
                <div key={st} data-reveal="zoom" style={delay(i)} className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur">
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-gold text-navy"><Icon className="size-6" aria-hidden /></span>
                  <div className="flex flex-col"><dt className="order-2 text-sm text-slate-300">{rest.join(" ")}</dt><dd className="font-display text-3xl font-bold text-white">{num}</dd></div>
                </div>
              );
            })}
          </dl>
        </section>
      )}

      {/* Programme options (merged pages) */}
      {variants && (
        <section id="options" className="section relative isolate scroll-mt-36 overflow-hidden bg-navy">
          <Image src={imageUrl(variants[1].image)} alt="" fill sizes="100vw" className="-z-20 object-cover opacity-20" />
          <div className="absolute inset-0 -z-10 bg-linear-to-br from-navy via-navy/95 to-royal/50" aria-hidden />
          <ParticlesBg variant="dark" />
          <div className="container-x">
            <div data-reveal>
              <SectionHeading light eyebrow="Two ways to study" title={`Choose your ${p.title.replace(/^Online /, "")}`} text="Both options lead to the same UGC-entitled degree. Pick the one that fits your goals and budget." />
            </div>
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              {variants.map((v, i) => {
                const from = variantFrom(v.courseId);
                const vUnis = offers.filter((o) => o.c.id === v.courseId).map((o) => o.u);
                return (
                  <article key={v.courseId} data-reveal={i ? "right" : "left"} className={`group overflow-hidden rounded-3xl bg-white shadow-xl ${i ? "ring-4 ring-gold" : ""}`}>
                    <div className="relative h-52 overflow-hidden">
                      <Image src={imageUrl(v.image)} alt="" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-linear-to-t from-navy/85 to-transparent" aria-hidden />
                      <span className={`absolute left-5 top-5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${i ? "bg-gold text-navy" : "bg-white/90 text-navy"}`}>{v.badge}</span>
                      <h3 className="absolute bottom-4 left-6 right-6 font-display text-3xl font-bold text-white">{v.label}</h3>
                    </div>
                    <div className="p-6 sm:p-7">
                      <p className="text-muted">{v.summary}</p>
                      <ul className="mt-5 grid gap-2.5">
                        {v.extras.map((x) => (
                          <li key={x} className="flex items-start gap-2.5 text-sm font-medium text-ink">
                            {i ? <Award className="mt-0.5 size-5 shrink-0 text-gold-600" aria-hidden /> : <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-success" aria-hidden />} {x}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-t border-line pt-5">
                        <div>
                          <p className="text-xs text-muted">Fees from</p>
                          <p className="font-display text-2xl font-bold text-navy">{from ? <>{inr(from)}<span className="text-sm font-normal text-muted"> / semester</span></> : "On request"}</p>
                          <ul className="mt-2 flex flex-wrap gap-1.5">{vUnis.map((u) => <li key={u.slug}><CollegeLogo college={u} size="sm" /></li>)}</ul>
                        </div>
                        <a href="#enquiry" className={i ? "btn-gold" : "btn-primary"}>Apply for {v.label} <ArrowRight className="size-4" aria-hidden /></a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Highlights */}
      <section id="highlights" className="section relative isolate scroll-mt-36 overflow-hidden bg-tint-warm">
        <Aurora flip />
        <ParticlesBg />
        <div className="container-x">
          <div data-reveal>
            <SectionHeading eyebrow="Programme highlights" title={`Why choose the ${p.title}?`} />
          </div>
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {p.highlights.map((h, i) => (
              <li key={h.title} data-reveal style={delay(i % 3, 100)} className="card card-hover group overflow-hidden">
                <div className="relative h-44 overflow-hidden">
                  <Image src={imageUrl(h.image)} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-linear-to-t from-navy/80 via-navy/15 to-transparent" aria-hidden />
                  <span className="absolute left-4 top-4 grid size-9 place-items-center rounded-xl bg-gold font-display text-sm font-bold text-navy shadow">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="absolute bottom-4 left-5 right-5 font-display text-xl font-bold text-white">{h.title}</h3>
                </div>
                <p className="p-5 text-sm text-muted">{h.text}</p>
              </li>
            ))}
          </ul>

          {/* Skills + specialisations */}
          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            <div data-reveal="left" className="card overflow-hidden">
              <div className="relative h-32"><Image src={imageUrl(p.highlights[1].image)} alt="" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" /><div className="absolute inset-0 bg-linear-to-t from-navy/80 to-transparent" aria-hidden /><h3 className="absolute bottom-3 left-6 text-lg font-semibold text-white">Skills you will build</h3></div>
              <ul className="flex flex-wrap gap-2 p-6">{p.skills.map((s) => <li key={s} className="rounded-full bg-royal-50 px-3.5 py-1.5 text-sm font-medium text-royal-700">{s}</li>)}</ul>
            </div>
            <div data-reveal="right" className="card overflow-hidden">
              <div className="relative h-32"><Image src={imageUrl(p.highlights[0].image)} alt="" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" /><div className="absolute inset-0 bg-linear-to-t from-navy/80 to-transparent" aria-hidden /><h3 className="absolute bottom-3 left-6 text-lg font-semibold text-white">Who should apply</h3></div>
              <ul className="flex flex-wrap gap-2 p-6">
                {whoFor(base.level).map((s) => (
                  <li key={s} className="inline-flex items-center gap-1.5 rounded-full bg-gold-50 px-3.5 py-1.5 text-sm font-medium text-amber-900"><Sparkles className="size-3.5" aria-hidden /> {s}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Specialisations */}
      {specList.length > 0 && (
        <section id="specialisations" className="section relative isolate scroll-mt-36 overflow-hidden bg-navy">
          <Image src={imageUrl(p.hero)} alt="" fill sizes="100vw" className="-z-20 object-cover opacity-15" />
          <div className="absolute inset-0 -z-10 bg-linear-to-b from-navy via-navy/95 to-navy" aria-hidden />
          <ParticlesBg variant="dark" />
          <div className="container-x">
            <div data-reveal>
              <SectionHeading light eyebrow={`${specList.length} specialisations`} title={`Online ${short} with in-demand specialisations`} text={cu ? "Choose the area that matches your career goals — tap a specialisation to see its elective subjects." : "Specialisations vary by university — ask a counsellor for the current list."} />
            </div>
            <ul className="mt-12 grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {specList.map((sp, i) => (
                <li key={sp.name} data-reveal style={delay(i % 4, 60)} className="group overflow-hidden rounded-2xl border border-white/15 bg-white/10 backdrop-blur">
                  <div className="relative h-28 overflow-hidden">
                    <Image src={imageUrl(photoFor(sp.name, i))} alt="" fill sizes="(min-width: 1280px) 22vw, (min-width: 640px) 45vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-linear-to-t from-navy/90 via-navy/30 to-transparent" aria-hidden />
                    <p className="absolute bottom-3 left-4 right-4 flex items-start gap-2 font-semibold leading-snug text-white">
                      <CheckCircle2 className="mt-0.5 size-4.5 shrink-0 text-gold" aria-hidden /> {sp.name}
                    </p>
                  </div>
                  {sp.electives.length > 0 && (
                    <details className="group/d px-4 py-3 text-sm text-slate-200 [&_summary::-webkit-details-marker]:hidden">
                      <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-gold">
                        View elective subjects <span className="transition-transform group-open/d:rotate-45" aria-hidden>+</span>
                      </summary>
                      <div className="mt-3 grid gap-3">
                        {sp.electives.map((e) => (
                          <div key={e.sem}>
                            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Semester {e.sem.replace(/\D/g, "")}</p>
                            <ul className="mt-1.5 grid gap-1">{e.subjects.map((x) => <li key={x} className="flex gap-2"><BookOpen className="mt-0.5 size-3.5 shrink-0 text-gold" aria-hidden /> {x}</li>)}</ul>
                          </div>
                        ))}
                      </div>
                    </details>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Curriculum */}
      <section id="curriculum" className="section relative isolate scroll-mt-36 overflow-hidden bg-tint">
        <Aurora />
        <ParticlesBg />
        <div className="container-x">
          <div data-reveal>
            <SectionHeading eyebrow="Syllabus & curriculum" title={`${p.title} syllabus`} text={totalCredits ? `What you will study, semester by semester — ${totalCredits} credits in total.` : "What you will study, semester by semester."} />
          </div>
          <ol className={`mt-12 grid gap-6 sm:grid-cols-2 ${curriculum.length > 4 ? "lg:grid-cols-3" : curriculum.length > 2 ? "lg:grid-cols-4" : ""}`}>
            {curriculum.map((sem, i) => (
              <li key={sem.title} data-reveal style={delay(i % 3, 100)} className="card group flex flex-col overflow-hidden">
                <div className="relative h-28 overflow-hidden">
                  <Image src={imageUrl(semPool[i % semPool.length])} alt="" fill sizes="(min-width: 1024px) 30vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-linear-to-t from-navy/85 to-navy/20" aria-hidden />
                  <p className="absolute bottom-3 left-5 font-display text-2xl font-bold text-white">{sem.title}</p>
                  <span className="absolute right-4 top-4 rounded-full bg-white/90 px-2.5 py-0.5 text-xs font-bold text-navy">{sem.credits ? `${sem.credits} credits` : `${sem.subjects.length} subjects`}</span>
                </div>
                <ul className="grid gap-2 p-5">
                  {sem.subjects.map((s) => (
                    <li key={s.name} className="flex items-start gap-2.5 text-sm text-ink">
                      <BookOpen className="mt-0.5 size-4 shrink-0 text-royal" aria-hidden />
                      <span className="flex-1">{s.name}</span>
                      {s.credits ? <span className="shrink-0 rounded-md bg-surface px-1.5 text-xs font-semibold text-muted">{s.credits} cr</span> : null}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-center text-xs text-muted">{cu ? <>Syllabus as published by Chandigarh University Online. <a href={cu.source} target="_blank" rel="noopener noreferrer" className="underline">Source</a></> : "Indicative curriculum. The final syllabus and electives are set by each university."}</p>
        </div>
      </section>

      {/* Fees */}
      <section id="fees" className="section relative isolate scroll-mt-36 overflow-hidden bg-tint-warm">
        <Aurora flip />
        <ParticlesBg />
        <div className="container-x">
          <div data-reveal>
            <SectionHeading eyebrow="Fee structure" title={uni ? `${p.title} fees at ${uni.shortName}` : `${p.title} fees by university`} text={uni ? "Semester, annual and full-programme fees." : "Compare semester, annual and full-programme fees from our partner universities."} />
          </div>
          <div data-reveal className="card mt-12 overflow-hidden">
            <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Fee comparison table (scrolls sideways on small screens)">
              <table className="w-full min-w-[720px] text-sm">
                <caption className="sr-only">{p.title} fees in Indian Rupees by university</caption>
                <thead className="bg-navy text-white">
                  <tr>
                    <th scope="col" className="px-5 py-3.5 text-left font-semibold">University</th>
                    {variants && <th scope="col" className="px-4 py-3.5 text-left font-semibold">Programme</th>}
                    <th scope="col" className="px-4 py-3.5 text-right font-semibold">Per semester</th>
                    <th scope="col" className="px-4 py-3.5 text-right font-semibold">Per year</th>
                    <th scope="col" className="px-4 py-3.5 text-right font-semibold">Full programme</th>
                    {hasEbd && <th scope="col" className="bg-royal-700 px-4 py-3.5 text-right font-semibold">With early bird</th>}
                    <th scope="col" className="px-4 py-3.5"><span className="sr-only">Actions</span></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {offers.map(({ u, c }) => (
                    <tr key={u.slug + c.id} className="hover:bg-surface">
                      <th scope="row" className="px-5 py-3.5 text-left font-medium">
                        <span className="flex items-center gap-3"><CollegeLogo college={u} size="sm" /> <span className="hidden text-navy xl:inline">{u.shortName}</span></span>
                      </th>
                      {variants && <td className="px-4 py-3.5 font-semibold text-navy">{c.short}</td>}
                      <td className="px-4 py-3.5 text-right tabular-nums">{c.fees?.semester ? inr(c.fees.semester) : "—"}</td>
                      <td className="px-4 py-3.5 text-right tabular-nums">{c.fees?.annual ? inr(c.fees.annual) : "—"}</td>
                      <td className="px-4 py-3.5 text-right font-bold tabular-nums text-navy">{c.fees?.total ? inr(c.fees.total) : "On request"}</td>
                      {hasEbd && <td className="bg-gold-50/60 px-4 py-3.5 text-right font-bold tabular-nums text-green-800">{c.fees?.ebd?.total ? inr(c.fees.ebd.total) : "—"}</td>}
                      <td className="px-4 py-3.5 text-right"><Link href={uni ? `/universities/${u.slug}#fees` : uniLink(u, p.slug)} className="whitespace-nowrap text-sm font-semibold text-royal hover:underline">Details →</Link></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {[
              { img: "1501504905252-473c47e087f8", Icon: IndianRupee, t: "Pay your way", d: "Per semester, per year or the full programme at once." },
              { img: "1434030216411-0b793f4b4173", Icon: Percent, t: hasEbd ? "Early bird discount" : "No hidden costs", d: hasEbd ? "Save more by paying early — ask your counsellor." : "We share the complete fee breakdown before you pay." },
              { img: "1770627016447-cb9d29ed0398", Icon: MessagesSquare, t: "Free fee guidance", d: "A counsellor helps you pick the best-value option." },
            ].map((x, i) => (
              <div key={x.t} data-reveal style={delay(i)} className="card flex items-center gap-4 p-3 pr-4">
                <span className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl">
                  <Image src={imageUrl(x.img)} alt="" fill sizes="80px" className="object-cover" />
                  <span className="absolute bottom-1 right-1 grid size-6 place-items-center rounded-md bg-gold text-navy shadow"><x.Icon className="size-3.5" aria-hidden /></span>
                </span>
                <span><span className="block font-semibold text-navy">{x.t}</span><span className="text-xs text-muted">{x.d}</span></span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-center text-xs text-muted">Fees in Indian Rupees as per the latest structure from each university; administrative charges are extra. Please confirm before payment.</p>
        </div>
      </section>

      {/* Know more */}
      <section id="know-more" className="section relative isolate scroll-mt-36 overflow-hidden bg-tint">
        <Aurora />
        <ParticlesBg />
        <div className="container-x">
          <div data-reveal>
            <SectionHeading eyebrow="Know more" title={`Know more about the ${title}`} text="Everything you need to know before you apply." />
          </div>
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {knowMore.map((sec, i) => (
              <li key={sec.heading} data-reveal style={delay(i % 3, 100)} className="card card-hover group overflow-hidden">
                <div className="relative h-36 overflow-hidden">
                  <Image src={imageUrl(photoFor(sec.heading, i))} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-linear-to-t from-navy/85 via-navy/25 to-transparent" aria-hidden />
                  <h3 className="absolute bottom-3 left-5 right-5 font-display text-xl font-bold text-white">{sec.heading}</h3>
                </div>
                <ul className="grid gap-2 p-5">
                  {sec.labels.map((l) => (
                    <li key={l} className="flex items-start gap-2.5 text-sm font-medium text-ink"><CheckCircle2 className="mt-0.5 size-4.5 shrink-0 text-success" aria-hidden /> {l}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Careers */}
      <section id="careers" className="section relative isolate scroll-mt-36 overflow-hidden bg-navy">
        <Image src={imageUrl(careers[0].image)} alt="" fill sizes="100vw" className="-z-20 object-cover opacity-15" />
        <div className="absolute inset-0 -z-10 bg-linear-to-b from-navy via-navy/95 to-navy" aria-hidden />
        <ParticlesBg variant="dark" />
        <div className="container-x">
          <div data-reveal>
            <SectionHeading light eyebrow="Career opportunities" title={`What can you become after an ${p.title.replace(/^Online /, "online ")}?`} text="Popular job roles for graduates of this programme." />
          </div>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {careers.map((c, i) => (
              <li key={c.role} data-reveal style={delay(i % 3, 100)} className="group relative isolate min-h-56 overflow-hidden rounded-2xl border border-white/10">
                <Image src={imageUrl(c.image)} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="-z-20 object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 -z-10 bg-linear-to-t from-navy via-navy/60 to-transparent" aria-hidden />
                <div className="flex h-full flex-col justify-end p-6">
                  <span className="grid size-10 place-items-center rounded-xl bg-gold text-navy"><BriefcaseBusiness className="size-5" aria-hidden /></span>
                  <h3 className="mt-3 font-display text-xl font-bold text-white">{c.role}</h3>
                  {c.salary ? <p className="mt-2 inline-flex w-fit items-center gap-1.5 rounded-full bg-gold px-3 py-1 text-sm font-bold text-navy"><IndianRupee className="size-3.5" aria-hidden /> {c.salary.replace(/^₹\s?/, "")} <span className="font-medium">avg. salary</span></p> : <p className="mt-1 text-sm text-slate-200">{c.text}</p>}
                </div>
              </li>
            ))}
          </ul>
          {cu && careers.some((c) => c.salary) && <p className="mt-8 text-center text-xs text-slate-400">Average annual salaries in India as published by Chandigarh University Online. Actual pay depends on experience, skills and employer.</p>}
          <p className="mt-4 text-center text-sm text-slate-300">Get resume building, interview preparation and job opportunity guidance from {site.name} after your degree.</p>
        </div>
      </section>

      {/* Admission process */}
      <section id="admission" className="section relative isolate scroll-mt-36 overflow-hidden bg-tint">
        <Aurora />
        <ParticlesBg />
        <div className="container-x">
          <div data-reveal>
            <SectionHeading eyebrow="Admission process" title={`How to apply for the ${p.title}`} />
          </div>
          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {admissionSteps.map((s, i) => {
              const Icon = StepIcons[i];
              return (
                <li key={s.title} data-reveal style={delay(i, 110)} className="card card-hover group relative overflow-hidden">
                  <div className="relative h-36 overflow-hidden">
                    <Image src={imageUrl(stepImgs[i])} alt="" fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-linear-to-t from-navy/75 to-transparent" aria-hidden />
                    <span className="absolute left-4 top-4 grid size-9 place-items-center rounded-full bg-gold font-display font-bold text-navy">{i + 1}</span>
                  </div>
                  <span className="absolute left-5 top-[124px] grid size-11 place-items-center rounded-xl bg-navy text-gold shadow-lg ring-4 ring-white"><Icon className="size-5" aria-hidden /></span>
                  <div className="p-5 pt-8">
                    <h3 className="font-semibold text-navy">{s.title}</h3>
                    <p className="mt-1.5 text-sm text-muted">{s.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Apply */}
      <section id="apply" className="section relative isolate scroll-mt-36 overflow-hidden bg-navy">
        <Image src={imageUrl(p.highlights[0].image)} alt="" fill sizes="100vw" className="-z-20 object-cover opacity-30" />
        <div className="absolute inset-0 -z-10 bg-linear-to-br from-navy via-navy/90 to-royal/50" aria-hidden />
        <ParticlesBg variant="dark" />
        <div className="container-x grid items-center gap-12 lg:grid-cols-[1fr_1.05fr]">
          <div data-reveal="left">
            <p className="eyebrow text-gold"><span className="h-px w-6 bg-gold" aria-hidden /> Admissions open</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-5xl">Apply for the {p.title}</h2>
            <p className="mt-5 text-lg text-slate-300">Get the latest fees, an eligibility check and step-by-step admission help — free, from a {site.name} counsellor.</p>
            <p className="mt-8 text-xs font-semibold uppercase tracking-wider text-slate-400">Offered by</p>
            <ul className="mt-3 flex flex-wrap gap-2.5">
              {unis.map((u) => <li key={u.slug}><Link href={uni ? `/universities/${u.slug}` : uniLink(u, p.slug)} className="block transition-transform hover:-translate-y-0.5"><CollegeLogo college={u} size="md" /></Link></li>)}
            </ul>
          </div>
          <div data-reveal="right">
            <AdmissionEnquiryForm defaultCollege={uni?.slug} title={uni ? `Enquire about ${p.title.replace(/^Online /, "")} at ${uni.shortName}` : `Enquire about the ${p.title}`} subtitle="A counsellor will call you back with fees, eligibility and admission steps." />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="section relative isolate scroll-mt-36 overflow-hidden bg-tint-warm">
        <Aurora flip />
        <ParticlesBg />
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div data-reveal="left">
            <SectionHeading align="left" eyebrow="FAQ" title={`${p.title} FAQs`} text="Still have questions? Our counsellors are available 24×7." />
            <div className="relative mt-8 hidden aspect-[4/3] overflow-hidden rounded-3xl lg:block">
              <Image src={imageUrl(p.highlights[1].image)} alt="" fill sizes="35vw" className="object-cover" />
            </div>
          </div>
          <div data-reveal="right"><FaqList items={p.faqs} /></div>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="section relative isolate overflow-hidden bg-tint">
          <Aurora />
          <div className="container-x">
            <div data-reveal><SectionHeading eyebrow="Explore more" title="Related programmes" /></div>
            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r, i) => (
                <li key={r.slug} data-reveal style={delay(i, 100)}>
                  <Link href={uni ? uniLink(uni, r.slug) : `/programmes/${r.slug}`} className="card card-hover group block overflow-hidden">
                    <div className="relative h-44 overflow-hidden">
                      <Image src={imageUrl(r.hero)} alt="" fill sizes="(min-width: 1024px) 33vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-linear-to-t from-navy/80 to-transparent" aria-hidden />
                      <p className="absolute bottom-4 left-5 right-5 font-display text-xl font-bold text-white">{r.title}</p>
                    </div>
                    <p className="flex items-center justify-between gap-3 p-5 text-sm text-muted">{r.tagline} <ArrowRight className="size-4 shrink-0 text-royal transition-transform group-hover:translate-x-1" aria-hidden /></p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}

function genericSections(level: string) {
  return [
    { heading: "Key Highlights", labels: ["UGC-entitled online degree", "Live & recorded classes on the LMS", "Exams on weekends", "Degree & marksheets on DigiLocker", "Free counselling and 24×7 support"] },
    { heading: "Ideal Candidates", labels: whoFor(level) },
    { heading: "Teaching Methodology", labels: ["Live Interactive Classes", "Recorded Video Lectures", "Learning Management System (LMS)", "Case Studies & Assignments", "Industry Expert Sessions"] },
    { heading: "Benefits & Advantages", labels: ["Study anytime, anywhere", "Keep earning while you learn", "Same value as a regular degree", "No need to relocate", "Lower overall cost"] },
    { heading: "Documents Required", labels: ["Aadhaar card / ID proof", "Address proof", "Class 10 & 12 marksheets", ...(level === "Postgraduate" ? ["Graduation marksheet & degree"] : []), "Passport-size photograph"] },
    { heading: "Career Assistance", labels: ["Resume building", "Mock interviews", "LinkedIn profile help", "Job opportunity guidance"] },
  ];
}

function whoFor(level: string) {
  if (level === "Postgraduate") return ["Graduates in a related field", "Working professionals seeking promotion", "Government job aspirants", "Future lecturers & researchers"];
  if (level === "Diploma") return ["Students after 10+2", "Job seekers wanting quick skills", "Working people upskilling", "Small business owners"];
  return ["Students after 10+2", "Working professionals without a degree", "Government job aspirants", "Anyone restarting their studies"];
}
