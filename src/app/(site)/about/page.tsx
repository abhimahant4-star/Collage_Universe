import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Eye, HandHeart, Target } from "lucide-react";
import AdmissionEnquiryForm from "@/components/AdmissionEnquiryForm";
import { FaqList, PageHero, SectionHeading } from "@/components/ui";
import { benefitIcons } from "@/components/icons";
import { imageUrl } from "@/data/colleges";
import { benefits, generalFaqs } from "@/data/content";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `About ${site.name} — we help students earn recognised online degrees with flexible classes, weekend exams, job assistance and 24×7 support.`,
  alternates: { canonical: "/about" },
  openGraph: { title: `About ${site.name}`, url: "/about" },
};

const howWeHelp = [
  { title: "Understand your goals", text: "We learn about your qualification, job and career plans before suggesting any programme." },
  { title: "Compare universities", text: "Compare online programmes, fees, payment options and recognition side by side." },
  { title: "Enrol with confidence", text: "We help you verify UGC entitlement, prepare documents and complete admission online." },
  { title: "Support till the end", text: "24×7 help during your studies, then job assistance and WES guidance after your degree." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Online degrees, made simple"
        text={`${site.name} helps students and working professionals earn recognised online degrees from trusted universities — with honest guidance at every step.`}
        image={imageUrl("1524178232363-1fb2b075b655")}
        crumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      {/* Who we are */}
      <section className="section">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div data-reveal="left">
            <SectionHeading align="left" eyebrow="Who we are" title="Your partner for online higher education" />
            <div className="mt-6 space-y-4 text-muted">
              <p>
                Not everyone can leave their job or city to study. {site.name} makes higher education possible for everyone by connecting
                students with online UG, PG and diploma programmes from trusted, UGC-entitled universities.
              </p>
              <p>
                Our advisors help you compare programmes and fees, understand how online degrees are recognised for government jobs and
                higher studies, and complete admission — then stay with you through weekend exams, assignments and job assistance.
                (Placeholder — add your organisation&apos;s own story.)
              </p>
            </div>
            <Link href="/colleges" className="btn-primary mt-8">
              Explore universities <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
          <div data-reveal="right" className="grid grid-cols-2 gap-4">
            <div className="relative aspect-[3/4] overflow-hidden rounded-3xl">
              <Image src={imageUrl("1427504494785-3a9ca7044f45")} alt="Students attending a lecture" fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
            </div>
            <div className="relative mt-10 aspect-[3/4] overflow-hidden rounded-3xl">
              <Image src={imageUrl("1521587760476-6c12a4b040da")} alt="A university library with rows of books" fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="section bg-white">
        <div className="container-x grid gap-6 md:grid-cols-3">
          {[
            { Icon: Target, title: "Our Mission", text: "To make recognised higher education accessible to every learner — wherever they live and whatever their schedule." },
            { Icon: Eye, title: "Our Vision", text: "To be India’s most trusted guide for online degrees, known for transparency, genuine care and student success." },
            { Icon: HandHeart, title: "Our Promise", text: "Honest advice, no pressure, and 24×7 support — from your first enquiry until you are job-ready." },
          ].map(({ Icon, title, text }, i) => (
            <div key={title} data-reveal style={{ "--reveal-delay": `${i * 100}ms` } as React.CSSProperties} className="card p-7">
              <span className="grid size-12 place-items-center rounded-xl bg-gold-50 text-gold-600">
                <Icon className="size-6" aria-hidden />
              </span>
              <h2 className="mt-5 font-display text-2xl font-semibold">{title}</h2>
              <p className="mt-3 text-muted">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How we help */}
      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="How we help" title="From first call to final degree" text="We stay with you through every stage of your online education." />
          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {howWeHelp.map((s, i) => (
              <li key={s.title} data-reveal style={{ "--reveal-delay": `${i * 100}ms` } as React.CSSProperties} className="card p-6">
                <span className="font-display text-4xl font-bold text-gold">0{i + 1}</span>
                <h3 className="mt-3 text-lg font-semibold text-navy">{s.title}</h3>
                <p className="mt-2 text-sm text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Why students use the platform */}
      <section className="section bg-navy">
        <div className="container-x">
          <SectionHeading light eyebrow="Why students choose us" title={`Why use ${site.name}?`} />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((f, i) => {
              const Icon = benefitIcons[f.icon];
              return (
                <li key={f.title} data-reveal style={{ "--reveal-delay": `${(i % 4) * 90}ms` } as React.CSSProperties} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                  <Icon className="size-7 text-gold" aria-hidden />
                  <h3 className="mt-4 font-semibold text-white">{f.title}</h3>
                  <p className="mt-2 text-sm text-slate-300">{f.text}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* FAQ + form */}
      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading align="left" eyebrow="FAQ" title="Common questions" />
            <div className="mt-8">
              <FaqList items={generalFaqs} />
            </div>
          </div>
          <AdmissionEnquiryForm title="Talk to an admission advisor" />
        </div>
      </section>
    </>
  );
}
