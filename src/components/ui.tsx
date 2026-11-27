import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { College } from "@/data/colleges";

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "center",
  light = false,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  align?: "center" | "left";
  light?: boolean;
}) {
  return (
    <div className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <p className={`eyebrow ${light ? "text-gold" : ""}`}>
          <span className={`h-px w-6 ${light ? "bg-gold" : "bg-royal"}`} aria-hidden />
          {eyebrow}
        </p>
      )}
      <h2 className={`mt-3 font-display text-3xl font-bold sm:text-4xl ${light ? "text-white" : ""}`}>{title}</h2>
      {text && <p className={`mt-4 text-lg ${light ? "text-slate-300" : "text-muted"}`}>{text}</p>}
    </div>
  );
}

/** Monogram used until a real college logo is supplied via `college.logo`. */
export function CollegeLogo({ college, size = "md" }: { college: Pick<College, "name" | "logo" | "brandColor" | "monogram">; size?: "md" | "lg" }) {
  const long = (college.monogram?.length ?? 2) > 2;
  const dim = size === "lg" ? `size-20 ${long ? "text-xl" : "text-2xl"}` : `size-12 ${long ? "text-sm" : "text-base"}`;
  if (college.logo) {
    return (
      <span className={`relative block ${dim} overflow-hidden rounded-xl bg-white ring-1 ring-line`}>
        <Image src={college.logo} alt={`${college.name} logo`} fill className="object-contain p-1.5" sizes="80px" />
      </span>
    );
  }
  const initials = college.monogram ?? college.name
    .replace(/&/g, "")
    .split(/\s+/)
    .filter((w) => w && !["of", "and", "the"].includes(w.toLowerCase()))
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
  return (
    <span
      role="img"
      aria-label={`${college.name} logo`}
      className={`grid ${dim} shrink-0 place-items-center rounded-xl font-display font-bold text-white ring-2 ring-white`}
      style={{ backgroundColor: college.brandColor }}
    >
      {initials}
    </span>
  );
}

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1 text-sm text-slate-300">
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-1">
            {i > 0 && <ChevronRight className="size-4 text-slate-400" aria-hidden />}
            {item.href ? (
              <Link href={item.href} className="hover:text-white">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-white">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Navy banner used at the top of inner pages. */
export function PageHero({
  title,
  text,
  image,
  crumbs,
  children,
}: {
  title: string;
  text?: string;
  image: string;
  crumbs: { label: string; href?: string }[];
  children?: React.ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy">
      <Image src={image} alt="" fill priority sizes="100vw" className="-z-10 object-cover opacity-25" />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-navy via-navy/90 to-navy/60" aria-hidden />
      <div className="container-x py-16 sm:py-20">
        <Breadcrumbs items={crumbs} />
        <h1 className="animate-rise mt-4 max-w-3xl font-display text-4xl font-bold text-white sm:text-5xl">{title}</h1>
        {text && <p className="animate-rise mt-4 max-w-2xl text-lg text-slate-300 [animation-delay:80ms]">{text}</p>}
        {children}
      </div>
    </section>
  );
}

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line rounded-2xl border border-line bg-white">
      {items.map((f) => (
        <details key={f.q} className="group px-5 sm:px-6 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold text-navy">
            {f.q}
            <span className="grid size-7 shrink-0 place-items-center rounded-full bg-surface text-royal transition-transform group-open:rotate-45" aria-hidden>
              +
            </span>
          </summary>
          <p className="pb-5 text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
