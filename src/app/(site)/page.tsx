import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, CheckCircle2, Phone, Quote } from "lucide-react";
import AdmissionEnquiryForm from "@/components/AdmissionEnquiryForm";
import CollegeCard from "@/components/CollegeCard";
import QuickSearch from "@/components/QuickSearch";
import { SectionHeading } from "@/components/ui";
import { categoryIcons, featureIcons } from "@/components/icons";
import { colleges, featuredColleges, imageUrl, locations } from "@/data/colleges";
import { categories } from "@/data/categories";
import { courses } from "@/data/courses";
import { admissionSteps, testimonials, whyChooseUs } from "@/data/content";
import { site } from "@/data/site";

export default function HomePage() {
  const stats = [
    { value: colleges.length, label: "Colleges & universities" },
    { value: `${courses.length}+`, label: "Courses & programmes" },
    { value: categories.length, label: "Education streams" },
    { value: locations.length, label: "Cities" },
  ];

  return (
    <>
      {/* B. Hero */}
      <section className="relative isolate overflow-hidden bg-navy">
        <Image
          src={imageUrl("1522202176988-66273c2fd55f")}
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover opacity-30"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-navy via-navy/92 to-navy/70" aria-hidden />
        <div className="container-x grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-[1.15fr_1fr] lg:gap-14 lg:py-24">
          <div className="animate-rise">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3.5 py-1.5 text-sm text-slate-200">
              <span className="size-2 rounded-full bg-gold" aria-hidden /> Admissions open for the new academic session
            </p>
            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.1] text-white sm:text-5xl lg:text-6xl">
              Discover Your Future. <span className="text-gold">Choose the Right University.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-slate-300">
              Explore leading colleges, discover the right courses and take the next step towards your dream career.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/colleges" className="btn-gold px-6 text-base">
                Explore Colleges <ArrowRight className="size-5" aria-hidden />
              </Link>
              <a href="#enquiry" className="btn-ghost-light px-6 text-base">
                Get Admission Guidance
              </a>
            </div>
            <ul className="mt-10 grid max-w-lg grid-cols-1 gap-3 text-sm text-slate-200 sm:grid-cols-2">
              {["Free one-to-one counselling", "Compare colleges & courses", "Help with documents", "Quick call-back"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <CheckCircle2 className="size-5 shrink-0 text-gold" aria-hidden /> {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="animate-rise [animation-delay:120ms]">
            <AdmissionEnquiryForm compact title="Get Free Admission Guidance" subtitle="Fill in your details — our advisor will call you back." />
          </div>
        </div>
      </section>

      {/* Stats band */}
      <section aria-label="Portal at a glance" className="border-b border-line bg-white">
        <dl className="container-x grid grid-cols-2 divide-line py-8 sm:grid-cols-4 sm:divide-x">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col px-4 py-3 text-center">
              <dt className="order-2 text-sm text-muted">{s.label}</dt>
              <dd className="font-display text-3xl font-bold text-navy">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* C. Quick search */}
      <section className="section pb-0">
        <div className="container-x">
          <SectionHeading eyebrow="Find your college" title="Search colleges & courses" text="Filter by college name, course, stream or city to find institutions that match your goals." />
          <div className="mt-10">
            <QuickSearch />
          </div>
        </div>
      </section>

      {/* D. Featured colleges */}
      <section className="section">
        <div className="container-x">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading align="left" eyebrow="Featured institutions" title="Featured colleges & universities" text="Explore a selection of institutions and the programmes they offer." />
            <Link href="/colleges" className="btn-outline shrink-0">
              View all {colleges.length} colleges <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredColleges.map((c) => (
              <CollegeCard key={c.slug} college={c} />
            ))}
          </div>
        </div>
      </section>

      {/* E. Explore courses */}
      <section className="section bg-white">
        <div className="container-x">
          <SectionHeading eyebrow="Explore courses" title="Programmes across every stream" text="Choose a stream to see the colleges that offer related courses." />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((cat) => {
              const Icon = categoryIcons[cat.id];
              const count = colleges.filter((c) => c.categories.includes(cat.id)).length;
              return (
                <li key={cat.id}>
                  <Link href={`/colleges?stream=${cat.id}`} className="card card-hover group flex h-full flex-col p-6">
                    <span className="grid size-12 place-items-center rounded-xl bg-royal-50 text-royal transition-colors group-hover:bg-royal group-hover:text-white">
                      <Icon className="size-6" aria-hidden />
                    </span>
                    <h3 className="mt-5 text-lg font-semibold text-navy">{cat.name}</h3>
                    <p className="mt-2 flex-1 text-sm text-muted">{cat.description}</p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-royal">
                      {count} {count === 1 ? "college" : "colleges"} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* F. Why choose us */}
      <section className="section">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
              <Image src={imageUrl("1523240795612-9a054b0db644")} alt="Students discussing courses together on campus" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="card absolute -bottom-6 right-4 flex max-w-xs items-center gap-3 p-4 sm:right-6">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-gold-50 text-gold-600">
                <BadgeCheck className="size-6" aria-hidden />
              </span>
              <p className="text-sm font-medium text-navy">Unbiased guidance focused on what suits you</p>
            </div>
          </div>
          <div>
            <SectionHeading align="left" eyebrow="Why choose us" title="Admission guidance made simple" text={`${site.name} brings colleges, courses and expert guidance together so you can make confident decisions.`} />
            <ul className="mt-8 grid gap-5 sm:grid-cols-2">
              {whyChooseUs.map((f) => {
                const Icon = featureIcons[f.icon];
                return (
                  <li key={f.title} className="flex gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-navy text-gold">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <div>
                      <h3 className="font-semibold text-navy">{f.title}</h3>
                      <p className="mt-1 text-sm text-muted">{f.text}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* G. Admission process */}
      <section className="section bg-navy">
        <div className="container-x">
          <SectionHeading light eyebrow="How it works" title="Your admission journey in 4 steps" />
          <ol className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
            <span className="absolute left-[12.5%] right-[12.5%] top-7 hidden h-px bg-white/20 md:block" aria-hidden />
            {admissionSteps.map((s, i) => (
              <li key={s.title} className="relative text-center">
                <span className="relative mx-auto grid size-14 place-items-center rounded-full border-4 border-navy bg-gold font-display text-xl font-bold text-navy ring-1 ring-gold/40">
                  {i + 1}
                </span>
                <h3 className="mt-5 text-lg font-semibold text-white">{s.title}</h3>
                <p className="mx-auto mt-2 max-w-60 text-sm text-slate-300">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* H. Testimonials (sample) */}
      <section className="section bg-white">
        <div className="container-x">
          <SectionHeading eyebrow="Student stories" title="What students & parents say" />
          <p className="mt-3 text-center text-xs text-muted">Sample testimonials — to be replaced with genuine student feedback.</p>
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <li key={t.name} className="card flex flex-col p-7">
                <Quote className="size-8 text-gold" aria-hidden />
                <blockquote className="mt-4 flex-1 text-ink">“{t.quote}”</blockquote>
                <div className="mt-6 flex items-center gap-3 border-t border-line pt-5">
                  <span className="grid size-11 place-items-center rounded-full bg-royal-50 font-semibold text-royal" aria-hidden>
                    {t.name[0]}
                  </span>
                  <div>
                    <p className="font-semibold text-navy">{t.name}</p>
                    <p className="text-sm text-muted">{t.detail}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* I. Call to action */}
      <section className="section">
        <div className="container-x">
          <div className="relative isolate overflow-hidden rounded-3xl bg-navy px-6 py-14 text-center sm:px-12">
            <div className="absolute -right-20 -top-20 -z-10 size-72 rounded-full bg-royal/30 blur-3xl" aria-hidden />
            <div className="absolute -bottom-24 -left-16 -z-10 size-72 rounded-full bg-gold/20 blur-3xl" aria-hidden />
            <h2 className="mx-auto max-w-2xl font-display text-3xl font-bold text-white sm:text-4xl">Your Dream College Is Just One Step Away.</h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-slate-300">Talk to an admission advisor today and get clear answers about courses, eligibility and the application process.</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <a href="#enquiry" className="btn-gold px-6 text-base">Submit an Enquiry <ArrowRight className="size-5" aria-hidden /></a>
              <a href={site.contact.phoneHref} className="btn-ghost-light px-6 text-base"><Phone className="size-5" aria-hidden /> {site.contact.phone}</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
