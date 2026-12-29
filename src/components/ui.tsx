import Image from "next/image";
import { isTallLogo } from "@/lib/logos";
import Link from "next/link";
import { useId } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import HeroBackdrop, { HeroCaption, HeroSlides, type HeroCaptionItem } from "./HeroBackdrop";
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
export function CollegeLogo({
  college,
  size = "md",
  monogramOnly = false,
  bare = false,
}: {
  college: Pick<College, "name" | "logo" | "brandColor" | "monogram">;
  size?: "sm" | "md" | "lg" | "xl";
  /** Force the square monogram even when a wide logo file exists. */
  monogramOnly?: boolean;
  /** No white plate: for logos on a light background. */
  bare?: boolean;
}) {
  const long = (college.monogram?.length ?? 2) > 2;
  const dim = size === "md" || size === "sm" ? `size-12 ${long ? "text-sm" : "text-base"}` : `size-20 ${long ? "text-xl" : "text-2xl"}`;
  if (college.logo && !monogramOnly) {
    const tall = isTallLogo(college.logo);
    if (bare) {
      return (
        <span className={`inline-flex ${size === "sm" ? "h-11" : "h-16"} max-w-full shrink-0 items-center`}>
          {/* eslint-disable-next-line @next/next/no-img-element -- SVG/WebP logos served as-is */}
          <img src={college.logo} alt={`${college.name} logo`} className={`${tall ? "h-full" : size === "sm" ? "h-7" : "h-10"} w-auto ${size === "sm" ? "max-w-[min(110px,100%)]" : "max-w-[min(170px,100%)]"} object-contain`} loading="lazy" decoding="async" />
        </span>
      );
    }
    // Official logos are wide wordmarks with dark letters: on photos and navy they need a white plate.
    const plate = size === "xl" ? "h-20 w-full justify-center px-4" : size === "lg" ? `${tall ? "h-20" : "h-16"} max-w-full px-4` : size === "sm" ? "h-10 max-w-full px-2.5" : `${tall ? "h-15" : "h-12"} max-w-full px-2.5 sm:px-3`;
    const max = size === "xl" ? "max-w-full" : size === "lg" ? "max-w-full" : size === "sm" ? "max-w-[min(110px,100%)]" : "max-w-[min(170px,100%)]";
    return (
      <span className={`inline-flex ${plate} shrink-0 items-center rounded-xl bg-white shadow-sm ring-1 ring-line`}>
        {/* eslint-disable-next-line @next/next/no-img-element -- SVG/WebP logos served as-is */}
        <img src={college.logo} alt={`${college.name} logo`} className={`${tall ? "h-[92%]" : "h-[78%]"} w-auto ${max} object-contain`} loading="lazy" decoding="async" />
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

export function Breadcrumbs({ items, tone = "light" }: { items: { label: string; href?: string }[]; /** "dark" text for light backgrounds */ tone?: "light" | "dark" }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className={`flex flex-wrap items-center gap-1 text-sm ${tone === "dark" ? "text-muted" : "text-slate-300"}`}>
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-1">
            {i > 0 && <ChevronRight className="size-4 text-slate-400" aria-hidden />}
            {item.href ? (
              <Link href={item.href} className={`inline-block py-2 ${tone === "dark" ? "hover:text-royal" : "hover:text-white"}`}>
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className={tone === "dark" ? "font-semibold text-navy" : "text-white"}>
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
  captions,
  children,
}: {
  title: string;
  text?: string;
  /** Text that changes with each header photo (shown instead of `text`). */
  captions?: HeroCaptionItem[];
  /** One photo or a list of photos for the header slideshow. */
  image: string | readonly string[];
  crumbs: { label: string; href?: string }[];
  children?: React.ReactNode;
}) {
  const images = typeof image === "string" ? [image] : [...image];
  return (
    <HeroSlides count={images.length}>
    <section className="relative isolate overflow-hidden bg-navy">
      <HeroBackdrop images={images} label={`${title} slides`} />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-navy/85 via-navy/45 to-transparent" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-linear-to-t from-navy/60 to-transparent" aria-hidden />
      <div className="container-x pb-24 pt-20 sm:pb-28 sm:pt-24 lg:pb-32 lg:pt-28">
        <Breadcrumbs items={crumbs} />
        <h1 className="animate-rise mt-4 max-w-3xl font-display text-4xl font-bold text-white [text-shadow:0_2px_16px_rgb(0_0_0/0.35)] sm:text-5xl">{title}</h1>
        {captions?.length ? (
          <HeroCaption items={captions} className="animate-rise mt-5 [animation-delay:80ms]" />
        ) : text && <p className="animate-rise mt-4 max-w-2xl text-lg text-white/90 [animation-delay:80ms] [text-shadow:0_1px_10px_rgb(0_0_0/0.4)]">{text}</p>}
        {children}
      </div>
    </section>
    </HeroSlides>
  );
}

/** Question cards. One answer is open at a time, starting with the first. */
export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  const group = useId();
  return (
    <div className="grid gap-3">
      {items.map((f, i) => (
        <details
          key={f.q}
          name={group}
          open={i === 0}
          className="group overflow-hidden rounded-2xl border border-line bg-white shadow-[var(--shadow-card)] transition-colors open:border-gold hover:border-gold [&_summary::-webkit-details-marker]:hidden"
        >
          <summary className="flex min-h-15 cursor-pointer list-none items-center gap-4 px-4 py-3.5 font-semibold text-navy group-open:bg-gold-50 sm:px-5">
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-royal-50 text-sm font-bold tabular-nums text-royal-700 transition-colors group-open:bg-gold group-open:text-navy" aria-hidden>
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="flex-1">{f.q}</span>
            <ChevronDown className="size-5 shrink-0 text-gold-600 transition-transform duration-300 group-open:rotate-180" aria-hidden />
          </summary>
          <p className="px-4 pb-5 pt-3 text-[15px] leading-7 text-ink sm:pl-[4.5rem] sm:pr-6">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
