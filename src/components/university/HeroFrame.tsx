import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import AwardMedal from "@/components/home/AwardMedal";

type Props = {
  accent: string;
  /** Fills the photo area. */
  photo: React.ReactNode;
  medal: { top: string; value: string; suffix?: string; bottom: string };
  round: { src: string; position?: string; caption: string; Icon: LucideIcon };
  facts: { Icon: LucideIcon; label: string; value: string }[];
  children: React.ReactNode;
};

/** Header shared by university and course pages: coloured panel, clean photo, key figure, round photo and a fact card. */
export default function HeroFrame({ accent, photo, medal, round, facts, children }: Props) {
  return (
    <section className="relative bg-white" style={{ "--accent": accent, "--deep": `color-mix(in srgb, ${accent} 58%, #0a1526)` } as React.CSSProperties}>
      <div className="relative isolate overflow-hidden bg-linear-to-br from-(--deep) to-(--accent) lg:min-h-[28rem]">
        {/* Photo: strip on top on phones and tablets, right side on desktop */}
        <div className="relative -z-20 h-56 overflow-hidden sm:h-80 lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-1/2 xl:w-[56%]">
          {photo}
          <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-navy/50 to-transparent to-50%" aria-hidden />
        </div>
        {/* Coloured panel with a curved gold edge */}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-y-0 left-0 -z-10 hidden h-full w-[66%] lg:block xl:w-[58%]" aria-hidden>
          <defs>
            <linearGradient id="uni-panel" x1="0" y1="0" x2="1" y2="0.6">
              <stop offset="0" stopColor="var(--deep)" /><stop offset="1" stopColor={accent} />
            </linearGradient>
          </defs>
          <path d="M0 0H84C106 30 100 72 80 100H0Z" fill="#ffffff" fillOpacity="0.35" />
          <path d="M0 0H82C104 30 98 72 78 100H0Z" fill="#f4b942" />
          <path d="M0 0H80.500C102.500 30 96.500 72 76.500 100H0Z" fill="url(#uni-panel)" />
        </svg>
        {/* Soft rings behind the text */}
        <svg viewBox="0 0 400 400" className="pointer-events-none absolute -left-40 -top-32 -z-10 size-[34rem] text-white/[0.07] max-lg:hidden" fill="none" stroke="currentColor" strokeWidth="26" aria-hidden>
          <circle cx="200" cy="200" r="60" /><circle cx="200" cy="200" r="120" /><circle cx="200" cy="200" r="180" />
        </svg>

        <div className="container-x relative lg:flex lg:min-h-[28rem] lg:items-center">
          <div className="slide-in min-w-0 pb-20 pt-5 lg:max-w-[33rem] lg:pb-16 lg:pt-3">{children}</div>
        </div>

        {/* Key figure on the curve, second photo in a round frame */}
        <AwardMedal {...medal} accent={accent} className="medal-in absolute! right-4 top-56 origin-bottom-right -translate-y-[94%] [scale:0.6] sm:right-6 sm:top-80 sm:-translate-y-[70%] sm:[scale:0.85] lg:left-[60%] lg:right-auto lg:top-[3.5rem] lg:w-44! lg:origin-center lg:translate-y-0 lg:[scale:1] xl:left-[52%] xl:top-[4.5rem] xl:w-52!" />
        <figure className="absolute bottom-16 right-[max(5rem,calc((100vw-80rem)/2+1rem))] hidden lg:block">
          <span className="relative block size-40 overflow-hidden rounded-full border-[6px] border-white shadow-[var(--shadow-lift)] outline-4 outline-gold xl:size-56">
            <Image src={round.src} alt="" fill sizes="340px" style={{ objectPosition: round.position }} className="object-cover" />
          </span>
          <figcaption className="absolute -bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-gold px-4 py-1.5 text-sm font-bold text-navy shadow-lg"><round.Icon className="size-4" aria-hidden /> {round.caption}</figcaption>
        </figure>
      </div>

      {/* Fact card resting on the header */}
      <div className="container-x relative z-10 -mt-12">
        <dl className="grid grid-cols-[1.2fr_1fr] gap-x-3 sm:grid-cols-2 gap-y-5 rounded-2xl border-b-4 border-(--accent) bg-white px-4 py-5 shadow-[var(--shadow-lift)] sm:px-6 lg:grid-cols-4 lg:divide-x lg:divide-line lg:px-2">
          {facts.map((f) => (
            <div key={f.label} className="flex items-center gap-2 sm:gap-3 lg:px-5">
              <span className="grid size-10 sm:size-12 shrink-0 place-items-center rounded-full bg-(--accent) text-white max-[359px]:hidden"><f.Icon className="size-5" aria-hidden /></span>
              <div className="flex min-w-0 flex-col">
                <dt className="order-2 text-xs text-muted sm:text-sm">{f.label}</dt>
                <dd className="font-bold lining-nums leading-tight text-navy max-sm:text-[15px] sm:text-xl lg:max-xl:text-[1.05rem]">{f.value}</dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
      <div className="h-6" aria-hidden />
    </section>
  );
}
