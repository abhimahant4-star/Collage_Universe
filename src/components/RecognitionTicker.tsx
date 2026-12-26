/* eslint-disable @next/next/no-img-element -- small official recognition logos */
import { GraduationCap } from "lucide-react";

const items = [
  { key: "ugc", logo: "/img/logos/ugc-96.webp", alt: "UGC logo", label: "UGC Entitled" },
  { key: "naac", logo: "/img/logos/naac-grade-a-plus-256.webp", alt: "NAAC Grade A+ logo", label: "NAAC Accredited" },
  { key: "nirf", logo: "/img/logos/nirf-256.webp", alt: "NIRF logo", label: "NIRF Ranked" },
  { key: "wes", logo: "/logos/wes.svg", alt: "WES logo", label: "WES Recognised · USA & Canada" },
  { key: "ugpg", label: "UG & PG Degrees" },
];

function Item({ it, hidden }: { it: (typeof items)[number]; hidden?: boolean }) {
  return (
    <li className="flex shrink-0 items-center gap-2 px-6" aria-hidden={hidden || undefined}>
      <span className="grid h-6 min-w-6 place-items-center rounded bg-white px-1 shadow-sm ring-1 ring-line">
        {it.logo ? (
          <img src={it.logo} fetchPriority="low" alt={hidden ? "" : it.alt} className="h-5 w-auto max-w-14 object-contain" />
        ) : (
          <GraduationCap className="size-4 text-royal" aria-hidden />
        )}
      </span>
      <span className="whitespace-nowrap text-xs font-semibold text-navy">{it.label}</span>
      <span className="ml-6 size-1 rounded-full bg-gold" aria-hidden />
    </li>
  );
}

/** Thin, always-running ribbon of recognition logos shown under the navbar. */
export default function RecognitionTicker() {
  // Four copies of the list: the animation slides by half the track, so the loop is seamless.
  const track = [0, 1, 2, 3].flatMap((n) => items.map((it) => ({ it, n })));
  return (
    <div className="marquee relative overflow-hidden border-t border-line bg-[#f3f6fd]" aria-label="Recognitions and approvals">
      <ul className="animate-ticker flex h-8 w-max items-center">
        {track.map(({ it, n }) => (
          <Item key={`${it.key}-${n}`} it={it} hidden={n > 0} />
        ))}
      </ul>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-linear-to-r from-[#f3f6fd] to-transparent" aria-hidden />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-linear-to-l from-[#f3f6fd] to-transparent" aria-hidden />
    </div>
  );
}
