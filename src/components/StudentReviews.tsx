import Image from "next/image";
import { Star } from "lucide-react";
import { reviews } from "@/data/reviews";
import { getCollege, imageUrl } from "@/data/colleges";
import ParticlesBg from "./ParticlesBg";
import ReviewCarousel from "./ReviewCarousel";
import { CollegeLogo } from "./ui";


function Stars({ value, className = "size-4" }: { value: number; className?: string }) {
  return (
    <span className="flex gap-0.5" role="img" aria-label={`Rated ${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} className={`${className} ${n <= value ? "fill-gold text-gold" : "fill-slate-200 text-slate-200"}`} aria-hidden />
      ))}
    </span>
  );
}

/** Highlighted student reviews (home page). Photos are optional. */
export default function StudentReviews({ bg = "1790339613413-4908b5e9faff", headers = [] }: { bg?: string; headers?: string[] }) {
  let h = 0; // header photos go to reviews without their own photo
  if (!reviews.length) return null;
  const avg = reviews.reduce((n, r) => n + r.rating, 0) / reviews.length;
  const hasSample = reviews.some((r) => r.sample);

  return (
    <section id="reviews" aria-labelledby="reviews-h" className="section relative isolate scroll-mt-28 overflow-hidden bg-navy">
      <Image src={imageUrl(bg)} alt="" fill sizes="100vw" className="-z-20 object-cover opacity-15" />
      <div className="absolute inset-0 -z-10 bg-linear-to-br from-navy via-navy/95 to-royal/50" aria-hidden />
      <ParticlesBg variant="dark" />
      <div className="container-x">
        <div data-reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow justify-center text-gold"><span className="h-px w-6 bg-gold" aria-hidden /> Student reviews</p>
          <h2 id="reviews-h" className="mt-3 font-display text-3xl font-bold text-white sm:text-5xl">What our students say</h2>
          <div className="mx-auto mt-6 inline-flex flex-wrap items-center justify-center gap-3 rounded-full border border-gold/40 bg-white/10 px-5 py-2.5 backdrop-blur">
            <span className="font-display text-2xl font-bold text-gold">{avg.toFixed(1)}</span>
            <Stars value={Math.round(avg)} className="size-5" />
            <span className="text-sm text-slate-200">from {reviews.length} student reviews</span>
          </div>
        </div>

        <ReviewCarousel
          items={reviews.map((r) => {
            const uni = r.university ? getCollege(r.university) : undefined;
            return { name: r.name, detail: r.detail, programme: r.programme, rating: r.rating, text: r.text, photo: r.photo, cover: r.cover, coverAlt: r.coverAlt, badge: r.badge, headerPhoto: r.cover ? undefined : imageUrl(headers[h++] ?? "1790339611806-1f50a1c443a6"), logo: uni ? <CollegeLogo college={uni} size="sm" /> : undefined };
          })}
        />
        {hasSample && <p className="mt-6 text-center text-xs text-slate-400">Sample reviews — to be replaced with genuine student reviews.</p>}
      </div>
    </section>
  );
}
