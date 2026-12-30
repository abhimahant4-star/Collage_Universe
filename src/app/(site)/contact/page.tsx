import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarCheck, Clock, GraduationCap, Landmark, Mail, MapPin, MessageCircle, MessageCircleQuestion, Navigation, Phone, Trophy, UserRound, UsersRound } from "lucide-react";
import AdmissionEnquiryForm from "@/components/AdmissionEnquiryForm";
import { socialLinks } from "@/components/Footer";
import { Breadcrumbs, FaqList } from "@/components/ui";
import { imageUrl } from "@/data/colleges";
import { homeFaqs } from "@/data/content";
import { heroPhoto } from "@/data/images";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact ${site.name} for admission guidance. Call, WhatsApp, visit our Fazilka office or send an enquiry and a counsellor will help you choose the right university and course.`,
  alternates: { canonical: "/contact" },
  openGraph: { title: `Contact ${site.name}`, url: "/contact" },
};

const whatsapp = (text: string) => `https://wa.me/${site.contact.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
const map = encodeURIComponent(site.mapQuery);
const directions = `https://www.google.com/maps/dir/?api=1&destination=${map}`;
const external = (href: string) => (href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});

const QUICK = [
  { Icon: Mail, label: "Email Us", value: site.contact.email, note: "Write to our team", href: `mailto:${site.contact.email}` },
  { Icon: Phone, label: "Call Us", value: site.contact.phone, note: "Talk to a counsellor", href: site.contact.phoneHref },
  { Icon: MessageCircle, label: "WhatsApp", value: "Chat with our team", note: site.contact.whatsapp, href: whatsapp("Hello College Universe, I need admission guidance.") },
  { Icon: MapPin, label: "Visit Us", value: "Fazilka, Punjab", note: "See the way on the map", href: "#office" },
];

const WAYS = [
  { img: "px:7580780", pos: "50% 30%", Icon: CalendarCheck, title: "Book a Consultation", text: "Share your number and our counsellor will call you back.", cta: "Book Now", href: "#enquiry" },
  { img: "px:7580821", pos: "50% 25%", Icon: MessageCircleQuestion, title: "Ask an Expert", text: "Get answers about fees, eligibility and courses on WhatsApp.", cta: "Ask Now", href: whatsapp("Hello College Universe, I have a question about admission.") },
  { img: "1682962232755-f1d051ddb638", pos: "50% 40%", Icon: UsersRound, title: "Meet Our Students", text: "Read what students say about studying with our guidance.", cta: "Read Stories", href: "/#reviews" },
  { img: "/campus/cu-online/gate-hero.webp", pos: "50% 50%", Icon: Landmark, title: "Explore Universities", text: "See campus photos, courses and fees of our universities.", cta: "Explore Now", href: "/#universities" },
];

const FAQS = [homeFaqs[5], homeFaqs[0], homeFaqs[2], homeFaqs[3]];

/** The shared enquiry form in navy and gold. */
const NAVY_FORM =
  "h-full border-2! border-gold! bg-linear-to-br from-navy-900 via-navy to-navy-700 [&>h2]:text-3xl [&>h2]:text-gold [&>p]:text-slate-200 " +
  "[&_.field-label]:text-white [&_.field-label_span]:text-gold [&_form_p.text-muted]:text-slate-300 [&_form_p.text-danger:not([role=alert])]:text-[#ffb9b9]";

export default function ContactPage() {
  return (
    <>
      {/* Header */}
      <section className="relative isolate overflow-hidden bg-navy-900">
        <div className="relative -z-20 h-60 overflow-hidden sm:h-80 lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[56%]">
          <Image src={heroPhoto("px:4308093")} alt="Two people talking over notes and a laptop" fill priority sizes="(min-width: 1024px) 56vw, 100vw" className="object-cover object-[50%_35%]" />
          <div className="absolute inset-0 bg-linear-to-t from-navy-900 to-transparent to-45% lg:hidden" aria-hidden />
        </div>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-y-0 left-0 -z-10 hidden h-full w-[54%] lg:block" aria-hidden>
          <path d="M0 0H87.200C99.200 34 95.200 74 85.200 100H0Z" fill="#f4b942" />
          <path d="M0 0H86C98 34 94 74 84 100H0Z" fill="#0c1c31" />
        </svg>
        <div className="container-x lg:flex lg:min-h-[30rem] lg:items-center">
          <div className="slide-in pb-24 pt-2 lg:max-w-[27rem] xl:max-w-[32rem] lg:pb-28 lg:pt-10">
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact Us" }]} />
            <p className="eyebrow mt-3 text-gold">Let&apos;s stay connected <span className="h-px w-12 bg-gold" aria-hidden /></p>
            <h1 className="mt-3 font-display text-5xl font-bold leading-none text-white sm:text-6xl xl:text-7xl">Contact <span className="text-gold">Us</span></h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-200">Have a question or need guidance? We&apos;re just a message away!</p>
            <p className="mt-4 w-fit border-b-2 border-gold pb-1 font-display text-2xl italic text-gold sm:text-3xl">Your Dreams. Our Support.</p>
          </div>
        </div>
      </section>

      <div className="bg-[#faf7f0]">
        {/* Quick contact strip */}
        <div className="container-x relative z-10 -mt-14">
          <ul className="grid gap-x-2 rounded-3xl border-b-4 border-gold bg-white px-4 py-3 shadow-[var(--shadow-lift)] sm:grid-cols-2 sm:py-5 xl:grid-cols-4 xl:divide-x xl:divide-line">
            {QUICK.map(({ Icon, label, value, note, href }) => {
              const body = (
                <>
                  <span className="grid size-13 shrink-0 place-items-center rounded-full bg-navy text-gold shadow-md"><Icon className="size-6" aria-hidden /></span>
                  <span className="min-w-0">
                    <span className="block font-bold text-navy">{label}</span>
                    <span className="block font-semibold text-ink">{value.includes("@") ? <span className="text-sm">{value.split("@")[0]}@<wbr />{value.split("@")[1]}</span> : value}</span>
                    <span className="block text-sm text-muted">{note}</span>
                  </span>
                </>
              );
              const box = "flex h-full items-center gap-3.5 rounded-2xl px-2 py-3 xl:px-3";
              return <li key={label}>{href ? <a href={href} {...external(href)} className={`${box} transition-colors hover:bg-gold-50`}>{body}</a> : <div className={box}>{body}</div>}</li>;
            })}
          </ul>
        </div>

        {/* People and form */}
        <section aria-label="Talk to us" className="container-x grid grid-cols-1 gap-6 py-14 sm:py-16 lg:grid-cols-[1fr_1.45fr]">
          <div data-reveal="left" className="flex flex-col rounded-2xl border-2 border-gold bg-white p-5 shadow-[var(--shadow-card)] sm:p-7">
            <h2 className="font-display text-3xl font-bold">Talk to our team</h2>
            <p className="mt-2 text-muted">Call us directly. Admission guidance is free.</p>
            <ul className="mt-6 grid gap-4">
              {site.contact.people.map((p) => (
                <li key={p.name} className="rounded-2xl bg-tint p-4">
                  <p className="flex items-center gap-3 text-lg font-bold text-navy"><span className="grid size-11 place-items-center rounded-full bg-gold text-navy"><UserRound className="size-5" aria-hidden /></span>{p.name}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {p.phones.map((n) => (
                      <a key={n} href={`tel:+91${n.replace(/\D/g, "")}`} aria-label={`Call ${p.name} on ${n}`} className="btn min-h-11 flex-1 whitespace-nowrap bg-navy px-4 text-white hover:bg-navy-700"><Phone className="size-4 text-gold" aria-hidden /> {n}</a>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-5 flex items-start gap-2.5 text-ink"><Clock className="mt-0.5 size-5 shrink-0 text-gold-600" aria-hidden /><span><strong className="text-navy">Office time:</strong> {site.contact.hours}</span></p>
            <p className="mt-3 flex items-start gap-2.5 text-ink"><MapPin className="mt-0.5 size-5 shrink-0 text-gold-600" aria-hidden /><span>{site.contact.address}</span></p>
            <div className="mt-auto pt-6">
              <h3 className="font-semibold text-navy">Follow us</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {socialLinks.map(({ href, label, Icon }) => (
                  <li key={label}><a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="grid size-11 place-items-center rounded-full bg-gold text-navy transition-colors hover:bg-navy hover:text-gold"><Icon className="size-5" aria-hidden /></a></li>
                ))}
              </ul>
            </div>
          </div>
          <AdmissionEnquiryForm title="Send Us a Message" subtitle="Fill in the form and our admission team will get back to you." className={NAVY_FORM} />
        </section>

        {/* Other ways */}
        <section aria-labelledby="ways-h" className="container-x pb-14 sm:pb-16">
          <h2 id="ways-h" className="flex items-center gap-5 text-center font-display text-3xl font-bold before:h-px before:flex-1 before:bg-gold after:h-px after:flex-1 after:bg-gold sm:text-4xl">Other Ways to Connect</h2>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WAYS.map(({ img, pos, Icon, title, text, cta, href }) => (
              <li key={title} data-reveal>
                <a href={href} {...external(href)} className="group flex h-full flex-col overflow-hidden rounded-2xl border-2 border-gold bg-navy-900 text-white shadow-[var(--shadow-card)] transition-transform duration-300 hover:-translate-y-1">
                  <span className="relative block h-44 overflow-hidden">
                    <Image src={img.startsWith("/") ? img : imageUrl(img)} alt="" fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" style={{ objectPosition: pos }} className="object-cover transition-transform duration-700 group-hover:scale-105" />
                    <span className="absolute inset-0 bg-linear-to-t from-navy-900 to-transparent to-50%" aria-hidden />
                  </span>
                  <span className="relative flex flex-1 flex-col px-5 pb-5 pt-3">
                    <span className="absolute -top-8 right-4 grid size-13 place-items-center rounded-full border-2 border-gold bg-navy text-gold"><Icon className="size-6" aria-hidden /></span>
                    <span className="mt-3 text-lg font-bold">{title}</span>
                    <span className="mt-1.5 text-sm leading-6 text-slate-200">{text}</span>
                    <span className="mt-auto pt-5"><span className="btn-gold min-h-11 px-5">{cta} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden /></span></span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* Questions and map */}
        <section aria-label="Questions and office location" className="container-x grid grid-cols-1 gap-6 pb-14 sm:pb-16 lg:grid-cols-2">
          <div data-reveal="left" className="rounded-3xl border-2 border-gold bg-linear-to-br from-navy-900 to-navy p-5 sm:p-7">
            <h2 className="mb-5 flex items-center gap-3 font-display text-2xl font-bold text-white sm:text-3xl"><span className="grid size-11 shrink-0 place-items-center rounded-full bg-gold text-navy"><MessageCircleQuestion className="size-6" aria-hidden /></span>Frequently Asked Questions</h2>
            <FaqList items={FAQS} />
          </div>
          <div id="office" data-reveal="right" className="flex scroll-mt-32 flex-col rounded-3xl border-2 border-gold bg-linear-to-br from-navy-900 to-navy p-5 sm:p-7">
            <h2 className="mb-5 flex items-center gap-3 font-display text-2xl font-bold text-white sm:text-3xl"><span className="grid size-11 shrink-0 place-items-center rounded-full bg-gold text-navy"><MapPin className="size-6" aria-hidden /></span>Find Us on Map</h2>
            <iframe title={`Map of the area around the ${site.name} office in Fazilka`} src={`https://www.google.com/maps?q=${map}&output=embed`} className="block min-h-72 w-full flex-1 rounded-2xl border-0 bg-white" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
            <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-slate-200">{site.contact.address}</p>
              <a href={directions} target="_blank" rel="noopener noreferrer" className="btn-gold min-h-11 shrink-0 whitespace-nowrap px-5"><Navigation className="size-4" aria-hidden /> Get Directions</a>
            </div>
          </div>
        </section>

        {/* Closing banner */}
        <div className="container-x pb-16 sm:pb-20">
          <div data-reveal className="relative isolate flex flex-col gap-5 overflow-hidden rounded-3xl bg-linear-to-r from-gold via-[#ffd877] to-gold p-6 shadow-[var(--shadow-lift)] sm:flex-row sm:items-center sm:p-8">
            <GraduationCap className="absolute -bottom-10 right-1/4 -z-10 size-48 -rotate-12 text-navy/[0.07]" aria-hidden />
            <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-navy text-gold shadow-lg"><Trophy className="size-8" aria-hidden /></span>
            <div className="flex-1">
              <h2 className="font-display text-2xl font-bold sm:text-3xl">Your Success. Our Priority.</h2>
              <p className="mt-1 text-navy">We help you find the right university and build a brighter future.</p>
            </div>
            <Link href="/#universities" className="btn min-h-12 shrink-0 whitespace-nowrap bg-navy px-6 text-white hover:bg-navy-700">Explore Universities <ArrowRight className="size-5" aria-hidden /></Link>
          </div>
        </div>
      </div>
    </>
  );
}
