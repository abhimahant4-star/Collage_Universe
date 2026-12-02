import type { Metadata } from "next";
import Link from "next/link";
import { SearchX, X } from "lucide-react";
import AdmissionEnquiryForm from "@/components/AdmissionEnquiryForm";
import CollegeCard from "@/components/CollegeCard";
import QuickSearch from "@/components/QuickSearch";
import { PageHero } from "@/components/ui";
import { colleges } from "@/data/colleges";
import { categories, type CategoryId } from "@/data/categories";
import { courses } from "@/data/courses";
import ParticlesBg from "@/components/ParticlesBg";
import Aurora from "@/components/Aurora";

export const metadata: Metadata = {
  title: "All Universities",
  description: "Browse and search universities by name, course, stream and location. Compare programmes and send a free admission enquiry.",
  alternates: { canonical: "/universities" },
  openGraph: { title: "All Universities", url: "/universities" },
};

type SP = Promise<{ q?: string; course?: string; stream?: string; location?: string }>;

const one = (v: unknown) => (typeof v === "string" ? v.trim() : "");

/** Header slider: real campus photos of the partner universities (2 each; 1 for Guru Kashi, whose photos are smaller). */
const campusSlides = colleges
  .filter((c) => !c.sample)
  .flatMap((c) =>
    c.campus.slice(0, c.slug === "guru-kashi-university" ? 1 : 2).map((p, i) => ({
      src: p.src,
      caption: {
        title: c.name,
        text:
          i === 0
            ? `${c.location} · ${c.courses.length} online programmes${c.recognition ? ` · ${c.recognition}` : ""}`
            : c.hasFees
              ? `Online UG & PG programmes with fees from ₹${c.minSemesterFee!.toLocaleString("en-IN")} per semester.`
              : "Online UG & PG programmes — ask a counsellor for the latest fees.",
      },
    })),
  );

export default async function CollegesPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const q = one(sp.q);
  const course = one(sp.course);
  const stream = one(sp.stream) as CategoryId | "";
  const location = one(sp.location);
  const needle = q.toLowerCase();

  const results = colleges.filter((c) => {
    if (needle) {
      const hay = [c.name, c.shortName, c.city, c.state, ...c.courses.flatMap((x) => [x.name, x.short])].join(" ").toLowerCase();
      if (!hay.includes(needle)) return false;
    }
    if (course && !c.courses.some((x) => x.id === course)) return false;
    if (stream && !c.categories.includes(stream)) return false;
    if (location && c.city !== location) return false;
    return true;
  });

  const active = [
    q && { key: "q", label: `“${q}”` },
    course && { key: "course", label: courses.find((c) => c.id === course)?.short ?? course },
    stream && { key: "stream", label: categories.find((c) => c.id === stream)?.name ?? stream },
    location && { key: "location", label: location },
  ].filter(Boolean) as { key: string; label: string }[];

  const without = (key: string) => {
    const p = new URLSearchParams();
    for (const [k, v] of Object.entries({ q, course, stream, location })) if (v && k !== key) p.set(k, v);
    const s = p.toString();
    return s ? `/universities?${s}` : "/universities";
  };

  return (
    <>
      <PageHero
        title="Partner Universities"
        text="Search by university, course, stream or city and find the university that's right for you."
        image={campusSlides.map((s) => s.src)}
        captions={campusSlides.map((s) => s.caption)}
        crumbs={[{ label: "Home", href: "/" }, { label: "Universities" }]}
      />

      <section className="relative z-10 -mt-8 bg-linear-to-b from-transparent from-50% to-[#eef3ff] to-50%">
        <div className="container-x">
          <QuickSearch values={{ q, course, stream, location }} />
        </div>
      </section>

      <section className="section pt-10 relative isolate overflow-hidden bg-tint">
        <Aurora />
        <ParticlesBg />
        <div className="container-x">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-muted" aria-live="polite">
              Showing <strong className="text-navy">{results.length}</strong> of {colleges.length} colleges
            </p>
            {active.length > 0 && (
              <ul className="flex flex-wrap items-center gap-2" aria-label="Active filters">
                {active.map((f) => (
                  <li key={f.key}>
                    <Link href={without(f.key)} className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-royal-50 px-3 text-sm font-medium text-royal-700 hover:bg-royal hover:text-white" aria-label={`Remove filter ${f.label}`}>
                      {f.label} <X className="size-3.5" aria-hidden />
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/universities" className="text-sm font-semibold text-muted underline-offset-2 hover:text-royal hover:underline">
                    Clear all
                  </Link>
                </li>
              </ul>
            )}
          </div>

          {results.length ? (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((c, i) => (
                <div key={c.slug} data-reveal style={{ "--reveal-delay": `${(i % 3) * 90}ms` } as React.CSSProperties}>
                  <CollegeCard college={c} />
                </div>
              ))}
            </div>
          ) : (
            <div className="card mt-8 p-10 text-center">
              <SearchX className="mx-auto size-12 text-slate-400" aria-hidden />
              <h2 className="mt-4 font-display text-2xl font-semibold">No universities match your search</h2>
              <p className="mx-auto mt-2 max-w-md text-muted">Try removing a filter, or send us an enquiry and a counsellor will suggest suitable options.</p>
              <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                <Link href="/universities" className="btn-outline">Show all universities</Link>
                <a href="#enquiry" className="btn-primary">Ask a counsellor</a>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="section relative isolate overflow-hidden bg-tint-warm">
        <Aurora flip />
        <ParticlesBg />
        <div className="container-x grid items-center gap-10 lg:grid-cols-2">
          <div data-reveal="left">
            <p className="eyebrow">Need help choosing?</p>
            <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">Not sure which university is right for you?</h2>
            <p className="mt-4 text-lg text-muted">
              Tell us about your interests and qualifications. An admission counsellor will suggest universities and courses that fit your goals.
            </p>
          </div>
          <AdmissionEnquiryForm />
        </div>
      </section>
    </>
  );
}
