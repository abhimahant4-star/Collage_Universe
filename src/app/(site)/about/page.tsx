import type { Metadata } from "next";
import { isTallLogo } from "@/lib/logos";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpenCheck, Building2, ChevronDown, ClipboardCheck, Compass, Eye, Flag, HandHeart, Headphones, Lightbulb, MessageCircle, Phone, Quote, ShieldCheck, Signpost, Sprout, Target, UserRoundCheck, UsersRound, type LucideIcon } from "lucide-react";
import AboutHero from "@/components/about/AboutHero";
import AdmissionEnquiryForm from "@/components/AdmissionEnquiryForm";
import Aurora from "@/components/Aurora";
import SectionNav from "@/components/university/SectionNav";
import { SectionHeading } from "@/components/ui";
import { aboutText, journey, leaders, purpose } from "@/data/about";
import { colleges } from "@/data/colleges";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `About ${site.name} — a student-focused platform that brings multiple universities together. Read our leadership messages, mission, vision, promise and journey since 2019.`,
  alternates: { canonical: "/about" },
  openGraph: { title: `About ${site.name}`, url: "/about" },
};

const partners = colleges.filter((c) => !c.sample);
const delay = (i: number, step = 90) => ({ "--reveal-delay": `${i * step}ms` }) as React.CSSProperties;

const NAV: [string, string][] = [["who-we-are", "Who we are"], ["leadership", "Leadership"], ["mission", "Mission & Vision"], ["journey", "Journey"], ["partners", "Partners"], ["why-us", "Why us"], ["values", "Values"], ["talk-to-us", "Contact"]];

const WHAT_WE_DO: { Icon: LucideIcon; title: string; text: string }[] = [
  { Icon: Building2, title: "Explore", text: "Different universities in one place" },
  { Icon: BookOpenCheck, title: "Discover", text: "Courses that suit your goals" },
  { Icon: Signpost, title: "Decide", text: "With reliable information" },
];

const PURPOSE: { Icon: LucideIcon; title: string; text: string[] }[] = [
  { Icon: Target, title: "Our Mission", text: purpose.mission },
  { Icon: Eye, title: "Our Vision", text: purpose.vision },
];

const REASONS: { Icon: LucideIcon; title: string; text: string }[] = [
  { Icon: Building2, title: "Multiple University Options", text: "Explore opportunities across our university network and compare programmes to find an option that suits your goals." },
  { Icon: Compass, title: "Personalised Student Guidance", text: "Every student is different. We help you understand course options and decide based on your interests and aspirations." },
  { Icon: ClipboardCheck, title: "Admission Assistance", text: "From your first enquiry to application guidance, our team makes the admission process simpler and more convenient." },
  { Icon: ShieldCheck, title: "Transparency & Trust", text: "We share clear programme information, eligibility requirements and admission details, so you can make an informed choice." },
  { Icon: Headphones, title: "Dedicated Student Support", text: "Continued assistance and guidance, so you feel supported throughout your admission journey." },
];

const VALUES: { Icon: LucideIcon; title: string; text: string }[] = [
  { Icon: UserRoundCheck, title: "Student First", text: "Students are at the centre of everything we do." },
  { Icon: ShieldCheck, title: "Integrity", text: "We value honesty and transparency." },
  { Icon: Lightbulb, title: "Innovation", text: "We continuously improve our approach." },
  { Icon: Sprout, title: "Growth", text: "We believe in learning and growing together." },
];

const Rings = ({ className }: { className: string }) => (
  <svg viewBox="0 0 400 400" className={`absolute -z-10 ${className}`} fill="none" stroke="currentColor" strokeWidth="26" aria-hidden>
    <circle cx="200" cy="200" r="60" /><circle cx="200" cy="200" r="120" /><circle cx="200" cy="200" r="180" />
  </svg>
);

export default function AboutPage() {
  return (
    <>
      {/* 1. Header */}
      <AboutHero />
      <SectionNav name="About Us" sections={NAV} />

      {/* 2. Who we are */}
      <section id="who-we-are" className="section scroll-mt-14 overflow-hidden bg-white">
        <div className="container-x grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div data-reveal="left" className="relative isolate mx-auto w-full max-w-lg pb-10 pr-8 sm:pb-14 sm:pr-14 lg:max-w-none">
            <span className="absolute -left-3 -top-3 -z-10 size-40 rounded-3xl bg-gold sm:-left-4 sm:-top-4" aria-hidden />
            <div className="relative aspect-square overflow-hidden rounded-3xl shadow-[var(--shadow-lift)]">
              <Image src="/about/counselling.webp" alt="A counsellor guiding two students about their course options" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            </div>
            <div className="absolute bottom-0 right-0 aspect-[4/3] w-[46%] lg:w-1/2 overflow-hidden rounded-2xl border-[6px] border-white shadow-[var(--shadow-lift)]">
              <Image src="/about/group.webp" alt="Students and mentors talking around a table" fill sizes="(min-width: 1024px) 22vw, 50vw" className="object-cover" />
            </div>
          </div>
          <div data-reveal="right">
            <SectionHeading align="left" eyebrow="Who we are" title="More than admissions, we build educational futures" />
            <div className="mt-5 space-y-4 leading-relaxed text-ink">
              {aboutText.map((p) => <p key={p}>{p}</p>)}
            </div>
            <ul className="mt-7 grid gap-3 sm:grid-cols-3">
              {WHAT_WE_DO.map(({ Icon, title, text }) => (
                <li key={title} className="flex items-center gap-3 rounded-2xl border border-line bg-tint p-3.5 sm:flex-col sm:items-start sm:p-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-navy text-gold"><Icon className="size-5" aria-hidden /></span>
                  <span><span className="block font-bold text-navy">{title}</span><span className="block text-sm leading-snug text-muted">{text}</span></span>
                </li>
              ))}
            </ul>
            <p className="mt-6 border-l-4 border-gold pl-4 font-display text-xl font-bold text-navy sm:text-2xl">Your Education, Your Choice, Your Future!</p>
          </div>
        </div>
      </section>

      {/* 3. Leadership messages. On phones the message opens with a tap, so the page stays short */}
      <section id="leadership" className="section relative isolate scroll-mt-14 overflow-hidden bg-tint">
        <Aurora />
        <div className="container-x">
          <div data-reveal><SectionHeading eyebrow="Our leadership" title="Messages from our leaders" text="A word from the people behind College Universe." /></div>
          <div className="mt-12 grid gap-12 lg:gap-16">
            {leaders.map((l, i) => (
              <article key={l.role} data-reveal className={`flex flex-col items-center gap-10 lg:gap-12 ${i % 2 ? "lg:flex-row-reverse" : "lg:flex-row"}`}>
                <div className={`relative isolate shrink-0 ${l.width > l.height ? "w-full max-w-md lg:w-[40%] lg:max-w-none" : "w-4/5 max-w-xs lg:w-[29%] lg:max-w-none"}`}>
                  <span className={`absolute -bottom-3 -z-10 h-2/3 w-2/3 rounded-3xl bg-gold ${i % 2 ? "-right-3" : "-left-3"}`} aria-hidden />
                  <Image src={l.photo} alt={`${l.name || l.designation}, ${site.name}`} width={l.width} height={l.height} sizes="(min-width: 640px) 600px, 100vw" className="h-auto w-full rounded-3xl shadow-[var(--shadow-lift)]" />
                </div>
                <div className="relative min-w-0 rounded-3xl border border-line bg-white p-6 shadow-[var(--shadow-lift)] sm:p-9 lg:flex-1">
                  <span className="absolute -top-6 right-6 grid size-14 place-items-center rounded-2xl bg-gold text-navy shadow-lg sm:right-9 sm:size-16"><Quote className="size-7 fill-navy" aria-hidden /></span>
                  <h3 className="pr-16 font-display text-2xl font-bold text-navy sm:text-3xl">A Message from Our {l.role}</h3>
                  <blockquote className="mt-4">
                    <p className="font-display text-lg font-semibold italic leading-relaxed text-royal-700 sm:text-xl">“{l.lead}</p>
                    <input type="checkbox" id={`more-${l.role}`} className="peer sr-only sm:hidden" aria-label={`Show the full message from our ${l.role}`} />
                    <div className="mt-4 space-y-3 leading-relaxed text-ink max-sm:hidden max-sm:peer-checked:block">
                      {l.message.map((p, n) => <p key={p}>{p}{n === l.message.length - 1 && "”"}</p>)}
                    </div>
                    <label htmlFor={`more-${l.role}`} className="mt-3 inline-flex min-h-11 cursor-pointer items-center gap-1.5 font-semibold text-royal peer-checked:hidden peer-focus-visible:underline sm:hidden">Read full message <ChevronDown className="size-4" aria-hidden /></label>
                  </blockquote>
                  <p className="mt-5 flex items-center gap-4 border-t border-line pt-5">
                    <span className="h-11 w-1.5 rounded-full bg-gold" aria-hidden />
                    <span>
                      <span className="block font-display text-xl font-bold leading-tight text-navy">{l.name || l.designation}</span>
                      <span className="block text-sm font-semibold text-muted">{l.name ? `${l.designation}, ${site.name}` : site.name}</span>
                    </span>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Mission and vision side by side, the promise on a gold band below */}
      <section id="mission" className="section scroll-mt-14 bg-white">
        <div className="container-x">
          <div data-reveal><SectionHeading eyebrow="What drives us" title="Our Mission, Vision & Promise" /></div>
          <div className="mt-10 overflow-hidden rounded-3xl shadow-[var(--shadow-lift)] sm:mt-12">
            <div className="grid lg:grid-cols-2">
              {PURPOSE.map(({ Icon, title, text }, i) => (
                <div key={title} data-reveal style={delay(i, 100)} className={`relative isolate overflow-hidden p-7 sm:p-10 ${i ? "bg-navy-700" : "bg-linear-to-br from-navy-900 to-navy"}`}>
                  <Icon className="absolute -bottom-10 -right-10 -z-10 size-56 text-white/[0.05]" aria-hidden />
                  <div className="flex items-center gap-4">
                    <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-gold text-navy shadow-md sm:size-16"><Icon className="size-7 sm:size-8" aria-hidden /></span>
                    <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">{title}</h3>
                  </div>
                  <div className="mt-5 space-y-3 leading-relaxed text-slate-200">{text.map((p) => <p key={p}>{p}</p>)}</div>
                </div>
              ))}
            </div>
            <div data-reveal className="flex flex-col gap-4 bg-linear-to-r from-gold via-[#ffd36b] to-gold p-7 text-navy sm:flex-row sm:items-center sm:gap-7 sm:px-10 sm:py-8">
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-navy text-gold shadow-md sm:size-16"><HandHeart className="size-7 sm:size-8" aria-hidden /></span>
              <div className="sm:shrink-0"><h3 className="font-display text-2xl font-bold sm:text-3xl">Our Promise</h3><p className="font-semibold">{purpose.promise[0]}</p></div>
              <p className="font-medium leading-relaxed sm:border-l-2 sm:border-navy/25 sm:pl-7">{purpose.promise[1]}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Journey: a winding road with a pin for every year */}
      <section id="journey" className="section relative isolate scroll-mt-14 bg-linear-to-br from-navy-900 via-navy to-[#234a86]">
        <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden><Rings className="-left-52 -top-52 size-[38rem] text-white/[0.05]" /></div>
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.6fr] lg:gap-14">
          <div data-reveal className="self-start lg:sticky lg:top-44">
            <p className="eyebrow text-gold"><span className="h-px w-6 bg-gold" aria-hidden /> Our journey</p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-white sm:text-5xl">Eight years of growth, trust &amp; <span className="text-gold">opportunities</span></h2>
            <p className="mt-4 text-lg text-slate-300">Our journey is a reflection of our dedication, continuous learning and commitment to helping students shape their future.</p>
            <p className="mt-6 flex w-fit items-center gap-4 rounded-2xl border border-white/15 bg-white/[0.07] px-5 py-3 font-display text-3xl font-bold lining-nums text-gold sm:text-4xl">2019 <ArrowRight className="size-6 text-white" aria-hidden /> 2026</p>
          </div>
          <div className="relative">
            <span className="absolute bottom-2 left-[0.7rem] top-2 w-0.5 bg-linear-to-b from-gold via-gold/60 to-gold/20 sm:left-1/2 sm:-translate-x-1/2" aria-hidden />
            <ol className="grid gap-5 sm:grid-cols-2 sm:gap-x-14 sm:gap-y-6 sm:pb-16">
            {journey.map((j, i) => {
              const last = i === journey.length - 1;
              return (
                <li key={j.year} data-reveal style={delay(i % 2)} className="relative max-sm:pl-10 sm:even:top-16">
                  <span className={`absolute left-0 top-5 size-6 rounded-full border-4 border-navy bg-gold ring-2 ring-gold sm:top-8 ${i % 2 ? "sm:-left-10" : "sm:-right-10 sm:left-auto"}`} aria-hidden />
                  <div className={`h-full rounded-2xl border p-5 transition-colors hover:border-gold ${last ? "border-gold bg-gold/15" : "border-white/15 bg-white/[0.07]"}`}>
                    <h3 className="flex items-center gap-2 font-display text-3xl font-bold lining-nums leading-none text-gold">{last && <Flag className="size-5 shrink-0" aria-hidden />}{j.year}</h3>
                    <ul className="mt-3 grid gap-2">
                      {j.points.map((p) => (
                        <li key={p} className="flex items-start gap-2.5 leading-relaxed text-slate-200"><span className="mt-[0.6rem] size-1.5 shrink-0 rounded-full bg-gold" aria-hidden />{p}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}
            </ol>
          </div>
        </div>
      </section>

      {/* 6. University partners */}
      <section id="partners" className="section scroll-mt-14 bg-white">
        <div className="container-x">
          <div data-reveal><SectionHeading eyebrow="Our university partners" title="Strong partnerships. Greater opportunities." text="Through our associations with universities, we help students explore diverse academic programmes and make informed decisions about their future." /></div>
          <ul className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
            {partners.map((u, i) => (
              <li key={u.slug} data-reveal style={delay(i)}>
                <Link href={`/universities/${u.slug}`} className="card-hover group flex h-full flex-col items-center rounded-3xl border border-line bg-white p-4 text-center shadow-[var(--shadow-card)] hover:border-gold sm:p-6">
                  <span className="grid h-20 w-full place-items-center rounded-2xl bg-tint px-3 sm:h-24">
                    {/* eslint-disable-next-line @next/next/no-img-element -- official logos served as-is */}
                    <img src={u.logo} alt={`${u.name} logo`} loading="lazy" className={`${isTallLogo(u.logo) ? "max-h-18 sm:max-h-20" : "max-h-14 sm:max-h-16"} w-auto max-w-full object-contain`} />
                  </span>
                  <span className="mt-4 font-bold leading-snug text-navy">{u.shortName}</span>
                  <span className="mt-0.5 text-sm text-muted">University Partner</span>
                  <span className="mt-3 whitespace-nowrap rounded-full bg-gold-50 px-2.5 py-1 text-xs sm:px-3 sm:text-sm font-bold lining-nums text-navy ring-1 ring-gold/40">{u.courses.length} programmes</span>
                  <span className="mt-auto inline-flex items-center gap-1 pt-3 text-sm font-semibold text-royal group-hover:text-navy">View university <ArrowUpRight className="size-4" aria-hidden /></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. Why choose us */}
      <section id="why-us" className="section scroll-mt-14 bg-tint">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:gap-8">
            <div data-reveal="left" className="flex flex-col overflow-hidden rounded-3xl bg-navy shadow-[var(--shadow-lift)]">
              <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-80 lg:flex-1">
                <Image src="/about/office.webp" alt="A counsellor explaining course options to two students" fill sizes="(min-width: 1024px) 700px, 100vw" className="object-cover" />
              </div>
              <div className="relative isolate overflow-hidden border-t-4 border-gold bg-linear-to-br from-navy-900 via-navy to-royal/80 p-7 text-white sm:p-9">
                <Rings className="-bottom-32 -right-32 size-80 text-white/[0.07]" />
                <p className="eyebrow text-gold"><span className="h-px w-6 bg-gold" aria-hidden /> Why choose us</p>
                <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-white sm:text-4xl">Why Students Choose <span className="text-gold">{site.name}</span></h2>
                <p className="mt-3 text-slate-200">Because your education deserves the right guidance, the right opportunities and the right support.</p>
              </div>
            </div>
            <ul className="grid gap-4">
              {REASONS.map(({ Icon, title, text }, i) => (
                <li key={title} data-reveal style={delay(i % 3)} className="card-hover group relative isolate flex items-center gap-4 overflow-hidden rounded-2xl border border-line bg-white p-5 shadow-[var(--shadow-card)] sm:gap-5 sm:p-6">
                  <span className="absolute inset-y-0 left-0 w-1 bg-linear-to-b from-gold to-royal" aria-hidden />
                  <span className={`grid size-12 shrink-0 place-items-center rounded-xl shadow-md sm:size-14 ${i % 2 ? "bg-gold text-navy" : "bg-navy text-gold"}`}><Icon className="size-6" aria-hidden /></span>
                  <div className="min-w-0">
                    <h3 className="text-lg font-bold leading-snug text-navy">{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 8. Core values */}
      <section id="values" className="section scroll-mt-14 bg-white">
        <div className="container-x">
          <div data-reveal className="grid overflow-hidden rounded-3xl border border-line bg-white shadow-[var(--shadow-lift)] lg:grid-cols-[1fr_1.35fr]">
            <div className="relative aspect-[4/3] sm:aspect-[2/1] lg:order-last lg:aspect-auto lg:min-h-96">
              <Image src="/about/laptop.webp" alt="Three students studying together with a laptop" fill sizes="(min-width: 1024px) 760px, 100vw" className="object-cover" />
            </div>
            <div className="flex flex-col">
            <div className="flex flex-col justify-center bg-gold p-7 text-navy sm:px-9">
              <p className="text-xs font-bold uppercase tracking-[0.16em]">What we stand for</p>
              <h2 className="mt-2 font-display text-3xl font-bold leading-tight sm:text-4xl">Our Core Values</h2>
            </div>
            <ul className="grid flex-1 gap-px bg-line sm:max-lg:grid-cols-2">
              {VALUES.map(({ Icon, title, text }) => (
                <li key={title} className="group flex items-center gap-4 bg-white px-5 py-4 transition-colors hover:bg-gold-50 sm:px-9">
                  <span className="grid size-14 shrink-0 place-items-center rounded-full bg-navy text-gold ring-4 ring-gold/30"><Icon className="size-6" aria-hidden /></span>
                  <div><h3 className="font-display text-xl font-bold text-navy">{title}</h3><p className="mt-0.5 text-sm leading-relaxed text-muted">{text}</p></div>
                </li>
              ))}
            </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Talk to us */}
      <section id="talk-to-us" className="section relative isolate scroll-mt-14 overflow-hidden bg-navy">
        <Image src="/about/caps.webp" alt="" fill sizes="100vw" className="-z-20 object-cover object-bottom" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-navy-900/92 via-navy/85 to-navy/70" aria-hidden />
        <div className="container-x grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
          <div data-reveal="left">
            <p className="eyebrow text-gold"><UsersRound className="size-4" aria-hidden /> Let&apos;s shape your future together</p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-white sm:text-5xl">Your future starts with the <span className="text-gold">right choice.</span></h2>
            <p className="mt-5 text-lg text-slate-300">Your dreams are important, and choosing the right educational path is the first step towards achieving them. Let {site.name} guide you towards new possibilities.</p>
            <p className="mt-5 font-semibold text-white">Ready to begin your journey? Connect with our team and explore your higher education opportunities.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={site.contact.phoneHref} className="btn-gold px-6"><Phone className="size-4" aria-hidden /> Talk to Our Counsellor</a>
              <a href={`https://wa.me/${site.contact.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer" className="btn border border-white/40 bg-white/10 text-white hover:border-gold hover:text-gold"><MessageCircle className="size-4" aria-hidden /> WhatsApp us</a>
            </div>
          </div>
          <div data-reveal="right">
            <AdmissionEnquiryForm band title="Talk to an admission counsellor" subtitle="Share your details and we will call you back for free." />
          </div>
        </div>
      </section>
    </>
  );
}
