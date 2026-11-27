import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Eye, HandHeart, Target } from "lucide-react";
import AdmissionEnquiryForm from "@/components/AdmissionEnquiryForm";
import { FaqList, PageHero, SectionHeading } from "@/components/ui";
import { featureIcons } from "@/components/icons";
import { imageUrl } from "@/data/colleges";
import { generalFaqs, whyChooseUs } from "@/data/content";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${site.name} — our mission, vision and how we help students discover the right colleges and courses with free admission guidance.`,
  alternates: { canonical: "/about" },
  openGraph: { title: `About ${site.name}`, url: "/about" },
};

const howWeHelp = [
  { title: "Discover", text: "Browse institutions and programmes across streams and cities in one organised directory." },
  { title: "Compare", text: "Understand course options, duration and eligibility so you can shortlist with confidence." },
  { title: "Get guidance", text: "Talk to an advisor who explains the admission process, documents and timelines." },
  { title: "Apply", text: "Receive step-by-step support until you complete your application with the institution." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Helping students find the right path"
        text={`${site.name} is an admission guidance platform that connects students with colleges, courses and clear, honest information.`}
        image={imageUrl("1524178232363-1fb2b075b655")}
        crumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      {/* Who we are */}
      <section className="section">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading align="left" eyebrow="Who we are" title="A student-first admission guidance platform" />
            <div className="mt-6 space-y-4 text-muted">
              <p>
                Choosing a college is one of the most important decisions a student makes. {site.name} was created to make that decision
                easier by bringing information about colleges, universities and their programmes together in one place.
              </p>
              <p>
                Our admission advisors help students and parents understand course options, eligibility requirements and admission
                processes, so every family can make an informed choice. (Placeholder — replace with your organisation&apos;s own story.)
              </p>
            </div>
            <Link href="/colleges" className="btn-primary mt-8">
              Explore colleges <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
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
            { Icon: Target, title: "Our Mission", text: "To give every student easy access to accurate information and personal guidance, so they can choose the college and course that fit their goals." },
            { Icon: Eye, title: "Our Vision", text: "To be a trusted bridge between students and educational institutions, known for transparency and genuine care." },
            { Icon: HandHeart, title: "Our Promise", text: "Honest advice, no pressure, and support at every step — from first enquiry to final admission." },
          ].map(({ Icon, title, text }) => (
            <div key={title} className="card p-7">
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
          <SectionHeading eyebrow="How we help" title="From discovery to admission" text="We help students discover educational opportunities and move forward with confidence." />
          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {howWeHelp.map((s, i) => (
              <li key={s.title} className="card p-6">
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
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {whyChooseUs.map((f) => {
              const Icon = featureIcons[f.icon];
              return (
                <li key={f.title} className="rounded-2xl border border-white/10 bg-white/5 p-6">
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
