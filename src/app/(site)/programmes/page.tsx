import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, Clock, IndianRupee } from "lucide-react";
import ParticlesBg from "@/components/ParticlesBg";
import Aurora from "@/components/Aurora";
import { CollegeLogo, PageHero, SectionHeading } from "@/components/ui";
import { colleges, imageUrl } from "@/data/colleges";
import { courseById } from "@/data/courses";
import { heroPhoto } from "@/data/images";
import { programmes } from "@/data/programmes";
import { inr } from "@/lib/format";

export const metadata: Metadata = {
  title: "Online Programmes — UG, PG & Diploma",
  description: "Explore online MBA, BBA, BCA, MCA, BA, M.Com, M.A., M.Sc and diploma programmes from UGC-entitled universities. Compare fees, syllabus and careers.",
  alternates: { canonical: "/programmes" },
};

const partners = colleges.filter((c) => !c.sample);
const LEVELS = [
  { level: "Postgraduate", title: "Postgraduate programmes" },
  { level: "Undergraduate", title: "Undergraduate programmes" },
  { level: "Diploma", title: "Diploma programmes" },
] as const;

const cards = programmes.map((p) => {
  const base = courseById(p.courseIds[0]);
  const offers = p.courseIds.flatMap((id) => partners.flatMap((u) => u.courses.filter((c) => c.id === id).map((c) => ({ u, c }))));
  const sem = offers.map((o) => o.c.fees?.semester).filter((n): n is number => !!n);
  return {
    p,
    level: base.level,
    duration: offers[0]?.c.duration ?? base.duration,
    from: sem.length ? Math.min(...sem) : undefined,
    unis: Array.from(new Map(offers.map((o) => [o.u.slug, o.u])).values()),
  };
});

export default function ProgrammesPage() {
  return (
    <>
      <PageHero
        title="Online Programmes"
        image={[heroPhoto("1790339613413-4908b5e9faff"), heroPhoto("1675664535418-959dd68004fd"), heroPhoto("1577962917302-cd874c4e31d2")]}
        captions={[
          { title: "UG, PG & diploma — all online", text: "UGC-entitled programmes from leading universities, valid for government jobs and higher studies." },
          { title: "Study around your job", text: "Live and recorded classes, online assignments and exams on weekends." },
          { title: "Compare and choose with a counsellor", text: "Fees, syllabus and careers side by side — with free, honest guidance." },
        ]}
        crumbs={[{ label: "Home", href: "/" }, { label: "Programmes" }]}
      />
      {LEVELS.map(({ level, title }, li) => {
        const list = cards.filter((c) => c.level === level);
        if (!list.length) return null;
        return (
          <section key={level} className={`section relative isolate overflow-hidden ${li % 2 ? "bg-tint-warm" : "bg-tint"}`}>
            <Aurora flip={li % 2 === 1} />
            <ParticlesBg />
            <div className="container-x">
              <div data-reveal><SectionHeading eyebrow={`${list.length} programmes`} title={title} /></div>
              <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {list.map(({ p, duration, from, unis }, i) => (
                  <li key={p.slug} data-reveal style={{ "--reveal-delay": `${(i % 3) * 90}ms` } as React.CSSProperties}>
                    <Link href={`/programmes/${p.slug}`} className="card card-hover group flex h-full flex-col overflow-hidden">
                      <div className="relative h-48 overflow-hidden">
                        <Image src={imageUrl(p.hero)} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                        <div className="absolute inset-0 bg-linear-to-t from-navy/85 via-navy/20 to-transparent" aria-hidden />
                        {p.variants && (
                          <span className="absolute left-4 top-4 inline-flex items-center gap-1 rounded-full bg-gold px-2.5 py-1 text-xs font-bold text-navy">
                            <Award className="size-3.5" aria-hidden /> + {p.variants[1].badge}
                          </span>
                        )}
                        <h3 className="absolute bottom-4 left-5 right-5 font-display text-2xl font-bold leading-tight text-white">{p.title}</h3>
                      </div>
                      <div className="flex flex-1 flex-col p-5">
                        <p className="text-sm text-muted">{p.tagline}</p>
                        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                          <span className="inline-flex items-center gap-1.5 text-ink"><Clock className="size-4 text-royal" aria-hidden /> {duration}</span>
                          <span className="inline-flex items-center gap-1.5 text-ink"><IndianRupee className="size-4 text-royal" aria-hidden /> {from ? `From ${inr(from)} / sem` : "Fees on request"}</span>
                        </div>
                        <ul className="mt-4 flex flex-wrap gap-1.5">{unis.map((u) => <li key={u.slug}><CollegeLogo college={u} size="sm" /></li>)}</ul>
                        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-royal">
                          View details, syllabus & fees <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                        </span>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        );
      })}
    </>
  );
}
