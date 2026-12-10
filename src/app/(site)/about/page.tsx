import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Eye, HandHeart, Target } from "lucide-react";
import AdmissionEnquiryForm from "@/components/AdmissionEnquiryForm";
import { FaqList, PageHero, SectionHeading } from "@/components/ui";
import { benefitIcons } from "@/components/icons";
import { imageUrl } from "@/data/colleges";
import { heroPhoto } from "@/data/images";
import { photosFor } from "@/data/photoPlan";
import { benefits, generalFaqs } from "@/data/content";
import { site } from "@/data/site";
import ParticlesBg from "@/components/ParticlesBg";
import Aurora from "@/components/Aurora";

export const metadata: Metadata = {
  title: "About Us",
  description: `About ${site.name} — we help students earn recognised online degrees with weekend exams, DigiLocker degrees, job assistance and 24×7 support.`,
  alternates: { canonical: "/about" },
  openGraph: { title: `About ${site.name}`, url: "/about" },
};

const howWeHelp = [
  { title: "Understand your goals", text: "We learn about your qualification, job and career plans before suggesting any programme." },
  { title: "Compare universities", text: "Compare online programmes, fees, payment options and recognition side by side." },
  { title: "Enrol with confidence", text: "We help you verify UGC entitlement, prepare documents and complete admission online." },
  { title: "Support till the end", text: "24×7 help during your studies, then job assistance and WES guidance after your degree." },
];

const PH = photosFor("about");

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Online degrees, made simple"
        text={`${site.name} helps students and working professionals earn recognised online degrees from trusted universities — with honest guidance at every step.`}
        image={PH.list("hero").map((id) => heroPhoto(id))}
        captions={[
          { title: "Your partner in online education", text: `${site.name} helps students and working professionals earn recognised online degrees from trusted universities.` },
          { title: "Honest counselling, no pressure", text: "Compare universities, programmes and fees with a counsellor who puts your goals first." },
          { title: "With you from admission to degree", text: "Admission help, LMS and exam support, and job assistance after you graduate." },
        ]}
        crumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      {/* Who we are */}
      <section className="section relative isolate overflow-hidden bg-tint">
        <Aurora />
        <ParticlesBg />
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div data-reveal="left">
            <SectionHeading align="left" eyebrow="Who we are" title="Your partner for online higher education" />
            <div className="mt-6 space-y-4 text-muted">
              <p>
                Not everyone can leave their job or city to study. {site.name} makes higher education possible for everyone by connecting
                students with online UG, PG and diploma programmes from trusted, UGC-entitled universities.
              </p>
              <p>
                Our counsellors help you compare programmes and fees, understand how online degrees are recognised for government jobs and
                higher studies, and complete admission — then stay with you through weekend exams, assignments and job assistance.
                (Placeholder — add your organisation&apos;s own story.)
              </p>
            </div>
            <Link href="/#universities" className="btn-primary mt-8">
              Explore universities <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
          <div data-reveal="right" className="grid grid-cols-2 gap-4">
            <div className="relative aspect-[3/4] overflow-hidden rounded-3xl">
              <Image src={imageUrl(PH.list("intro")[0])} alt="Students attending a lecture" fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
            </div>
            <div className="relative mt-10 aspect-[3/4] overflow-hidden rounded-3xl">
              <Image src={imageUrl(PH.list("intro")[1])} alt="A university library with rows of books" fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="section relative isolate overflow-hidden bg-tint-warm">
        <Aurora flip />
        <ParticlesBg />
        <div className="container-x grid gap-6 md:grid-cols-3">
          {[
            { img: imageUrl(PH.list("values")[0]), Icon: Target, title: "Our Mission", text: "To make recognised higher education accessible to every learner — wherever they live and whatever their schedule." },
            { img: imageUrl(PH.list("values")[1]), Icon: Eye, title: "Our Vision", text: "To be India’s most trusted guide for online degrees, known for transparency, genuine care and student success." },
            { img: imageUrl(PH.list("values")[2]), Icon: HandHeart, title: "Our Promise", text: "Honest advice, no pressure, and 24×7 support — from your first enquiry until you are job-ready." },
          ].map(({ img, Icon, title, text }, i) => (
            <div key={title} data-reveal style={{ "--reveal-delay": `${i * 100}ms` } as React.CSSProperties} className="card card-hover group relative overflow-hidden">
              <div className="relative h-44 overflow-hidden">
                <Image src={img} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-linear-to-t from-navy/70 to-transparent" aria-hidden />
              </div>
              <span className="absolute left-7 top-[152px] grid size-12 place-items-center rounded-xl bg-gold text-navy shadow-lg ring-4 ring-white">
                <Icon className="size-6" aria-hidden />
              </span>
              <div className="p-7 pt-9">
                <h2 className="font-display text-2xl font-semibold">{title}</h2>
                <p className="mt-3 text-muted">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How we help */}
      <section className="section relative isolate overflow-hidden bg-tint">
        <Aurora />
        <ParticlesBg />
        <div className="container-x">
          <div data-reveal><SectionHeading eyebrow="How we help" title="From first call to final degree" text="We stay with you through every stage of your online education." /></div>
          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {howWeHelp.map((s, i) => (
              <li key={s.title} data-reveal style={{ "--reveal-delay": `${i * 100}ms` } as React.CSSProperties} className="card card-hover group overflow-hidden">
                <div className="relative h-32 overflow-hidden">
                  <Image src={imageUrl(PH.list("howWeHelp")[i])} alt="" fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-linear-to-t from-navy/80 to-transparent" aria-hidden />
                  <span className="absolute bottom-2 left-5 font-display text-4xl font-bold text-gold">0{i + 1}</span>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-navy">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Why students use the platform */}
      <section className="section relative isolate overflow-hidden bg-navy">
        <div className="bg-dots absolute inset-0 -z-10" aria-hidden />
        <ParticlesBg variant="dark" />
        <div className="container-x">
          <div data-reveal><SectionHeading light eyebrow="Why students choose us" title={`Why use ${site.name}?`} /></div>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((f, i) => {
              const Icon = benefitIcons[f.icon];
              return (
                <li key={f.title} data-reveal style={{ "--reveal-delay": `${(i % 4) * 90}ms` } as React.CSSProperties} className="group relative overflow-hidden rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md">
                  {f.icon === "digilocker" ? (
                    <div className="relative grid h-28 place-items-center overflow-hidden bg-white">
                      {/* eslint-disable-next-line @next/next/no-img-element -- official DigiLocker logo */}
                      <img src="/logos/digilocker.svg" alt="DigiLocker logo" className="h-12 w-auto transition-transform duration-700 group-hover:scale-110" />
                    </div>
                  ) : (
                  <div className="relative h-28 overflow-hidden">
                    <Image src={imageUrl(PH.list("benefits")[i])} alt="" fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-linear-to-t from-navy/80 to-transparent" aria-hidden />
                  </div>
                  )}
                  <span className="absolute left-5 top-[92px] grid size-10 place-items-center rounded-xl bg-gold text-navy shadow-lg"><Icon className="size-5" aria-hidden /></span>
                  <div className="p-6 pt-8">
                    <h3 className="font-semibold text-white">{f.title}</h3>
                    <p className="mt-2 text-sm text-slate-300">{f.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* FAQ + form */}
      <section className="section relative isolate overflow-hidden bg-tint-warm">
        <Aurora flip />
        <ParticlesBg />
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div data-reveal="left">
            <SectionHeading align="left" eyebrow="FAQ" title="Common questions" />
            <div className="mt-8">
              <FaqList items={generalFaqs} />
            </div>
          </div>
          <AdmissionEnquiryForm title="Talk to an admission counsellor" />
        </div>
      </section>
    </>
  );
}
