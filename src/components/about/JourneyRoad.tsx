import { journey } from "@/data/about";

/* Desktop road, drawn in a 1200 x H box: it starts wide at the bottom (2019) and narrows towards the top (2026). */
const W = 1200;
const H = 1290;
const FIRST = 1185;
const LAST = 150;
/** Where each year's pin touches the road. The last gap is larger, to leave room for the heading beside it. */
const pinY = (i: number) => (i === journey.length - 1 ? LAST : FIRST - i * 141);
const centre = (y: number) => 600 + 105 * Math.sin(((H - y) / 640) * 2 * Math.PI);
const width = (y: number) => 52 + 108 * (y / H) ** 1.3;
const r = (n: number) => Math.round(n * 10) / 10;

/** Outline of a strip that follows the road; `share` is its part of the road's width. */
function strip(from: number, to: number, share: number) {
  const left: string[] = [];
  const right: string[] = [];
  for (let y = from; y <= to; y += 6) {
    const slope = (centre(y + 1) - centre(y - 1)) / 2;
    const len = Math.hypot(1, slope);
    const half = (width(y) * share) / 2;
    left.push(`${r(centre(y) - half / len)} ${r(y + (half * slope) / len)}`);
    right.unshift(`${r(centre(y) + half / len)} ${r(y - (half * slope) / len)}`);
  }
  return `M${[...left, ...right].join("L")}Z`;
}
/** Where the text beside a pin starts, clear of the road over the whole height of the text. */
const textX = (y: number, side: 1 | -1) => {
  const edges = Array.from({ length: 18 }, (_, n) => y - 95 + n * 10).map((v) => side * (centre(v) + side * width(v) * 0.56));
  return side * Math.max(...edges, side * (centre(y) + side * width(y) * 0.4) + 34);
};
const ROAD = strip(LAST - 34, H + 60, 1);
const DASHES = Array.from({ length: 16 }, (_, i) => LAST + 10 + i * 74).map((y) => strip(y, y + 36, 0.09)).join("");

const Pin = ({ className = "", style }: { className?: string; style?: React.CSSProperties }) => (
  <svg viewBox="0 0 48 62" className={className} style={style} aria-hidden>
    <ellipse cx="24" cy="59" rx="9" ry="2.500" fill="#0b1a30" opacity="0.35" />
    <path fillRule="evenodd" fill="#f4b942" d="M24 0a24 24 0 0 0-8 46.600L22 58a2.300 2.300 0 0 0 4 0l6-11.400A24 24 0 0 0 24 0Zm0 11.500a12.500 12.500 0 1 1 0 25 12.500 12.500 0 0 1 0-25Z" />
  </svg>
);

function Milestone({ j, last }: { j: (typeof journey)[number]; last: boolean }) {
  return (
    <>
      <p className="font-display text-3xl font-bold lining-nums leading-none text-white lg:text-[2.1rem]">{j.year}</p>
      <h3 className={`mt-1.5 text-lg font-bold leading-snug ${last ? "text-gold underline decoration-2 underline-offset-4" : "text-gold"}`}>{j.title}</h3>
      <p className="mt-1 text-[0.95rem] leading-relaxed text-slate-200">{j.text}</p>
    </>
  );
}

const TITLE = <>our <span className="text-gold">journey</span></>;
const TEXT = "Eight years of growth, trust and opportunities, helping students shape their future.";

/** "Our journey" as a winding road with a gold map pin for every year. */
export default function JourneyRoad() {
  return (
    <section id="journey" aria-labelledby="journey-h" className="relative isolate scroll-mt-14 overflow-hidden bg-linear-to-b from-[#234a86] to-navy">
      <div className="container-x relative max-lg:py-16">
        <div data-reveal className="lg:absolute lg:right-8 lg:top-14 lg:z-10 xl:top-20 lg:w-[31%] lg:text-right">
          <h2 id="journey-h" className="font-display text-5xl font-bold leading-none text-white xl:text-6xl">{TITLE}</h2>
          <p className="mt-4 text-slate-200 lg:text-[1.05rem]">{TEXT}</p>
        </div>

        {/* Phones and tablets: the road runs down the left edge, 2019 first */}
        <ol className="relative mt-10 lg:hidden">
          {journey.map((j, i) => (
            <li key={j.year} className="relative min-h-36 pb-8 pl-24 sm:pl-32">
              <svg viewBox="0 0 80 100" preserveAspectRatio="none" className="absolute -bottom-px left-0 top-0 h-[calc(100%+1px)] w-20" fill="none" aria-hidden>
                {([["#d5ddec", 30, undefined], ["#234a86", 3, "14 12"]] as const).map(([stroke, w, dash]) => (
                  <path key={stroke} d={i % 2 ? "M22 0C22 50 58 50 58 100" : "M58 0C58 50 22 50 22 100"} stroke={stroke} strokeWidth={w} strokeDasharray={dash} vectorEffect="non-scaling-stroke" />
                ))}
              </svg>
              <Pin className={`absolute top-1 w-10 drop-shadow-md ${i % 2 ? "left-1" : "left-8"}`} />
              <div data-reveal><Milestone j={j} last={i === journey.length - 1} /></div>
            </li>
          ))}
        </ol>

        {/* Desktop: the road climbs from 2019 at the bottom to 2026 at the top */}
        <div className="relative hidden lg:block" style={{ height: H }}>
          <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden>
            <path d={ROAD} fill="#d5ddec" />
            <path d={DASHES} fill="#1c3a69" />
          </svg>
          <ol>
            {journey.map((j, i) => {
              const y = pinY(i);
              const right = i % 2 === 0;
              const x = centre(y) + (right ? 1 : -1) * width(y) * 0.4;
              const tx = textX(y, right ? 1 : -1);
              return (
                <li key={j.year}>
                  <Pin className="absolute w-14 -translate-x-1/2 -translate-y-full drop-shadow-lg" style={{ left: `${(x / W) * 100}%`, top: y }} />
                  <div data-reveal={right ? "right" : "left"} className="absolute w-[29%] xl:w-[27%]" style={{ top: y - 88, [right ? "left" : "right"]: `calc(${((right ? tx : W - tx) / W) * 100}% + 1.1rem)` }}>
                    <Milestone j={j} last={i === journey.length - 1} />
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
