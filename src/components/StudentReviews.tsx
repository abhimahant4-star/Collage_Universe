import Image from "next/image";
import { reviews } from "@/data/reviews";
import { getCollege, imageUrl } from "@/data/colleges";
import ReviewCarousel, { Stars } from "./ReviewCarousel";
import { CollegeLogo } from "./ui";

const logoFor = (slug?: string) => {
  const uni = slug ? getCollege(slug) : undefined;
  return uni ? <CollegeLogo college={uni} size="sm" bare /> : undefined;
};

/** Student reviews (home page) as matching cards; students with a photo come first. */
export default function StudentReviews({ bg = "1790339613413-4908b5e9faff" }: { bg?: string }) {
  if (!reviews.length) return null;
  const avg = reviews.reduce((n, r) => n + r.rating, 0) / reviews.length;
  const hasSample = reviews.some((r) => r.sample);
  const ordered = [...reviews.filter((r) => r.cover), ...reviews.filter((r) => !r.cover)];

  return (
    <section id="reviews" aria-labelledby="reviews-h" className="section relative isolate scroll-mt-28 overflow-hidden bg-navy">
      <Image src={imageUrl(bg)} alt="" fill sizes="50vw" className="-z-20 object-cover opacity-10 grayscale" />
      <div className="absolute inset-0 -z-10 bg-linear-to-br from-navy-900 via-navy/95 to-navy-700/90" aria-hidden />
      <div className="container-x">
        <div data-reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-gold"><span className="h-px w-6 bg-gold" aria-hidden /> Student reviews</p>
            <h2 id="reviews-h" className="mt-3 font-display text-3xl font-bold text-white sm:text-5xl">What our students say</h2>
            <p className="mt-3 max-w-xl text-slate-300">Students who chose their university with our guidance and are proud of their online degree journey.</p>
          </div>
          <div className="flex w-fit items-center gap-4 rounded-2xl border border-white/15 bg-white/5 px-5 py-3.5">
            <span className="font-display text-4xl font-bold lining-nums leading-none text-gold">{avg.toFixed(1)}</span>
            <span>
              <Stars value={Math.round(avg)} className="size-5" />
              <span className="mt-1 block whitespace-nowrap text-sm text-slate-300">{reviews.length} student reviews</span>
            </span>
          </div>
        </div>

        <ReviewCarousel items={ordered.map((r) => ({ name: r.name, programme: r.programme, rating: r.rating, text: r.text, photo: r.cover, photoAlt: r.coverAlt, badge: r.badge, logo: logoFor(r.university), nextLogo: logoFor(r.nextUniversity) }))} />
        {hasSample && <p className="mt-6 text-center text-xs text-slate-400">Sample reviews — to be replaced with genuine student reviews.</p>}
      </div>
    </section>
  );
}
