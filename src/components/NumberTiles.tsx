import type { LucideIcon } from "lucide-react";
import CountUp from "./CountUp";

export type NumberTile = { Icon: LucideIcon; value: number | string; suffix?: string; text: string };

/** Row of five coloured cards, each with one big figure. Numbers count up, strings show as they are. */
export default function NumberTiles({ title, note, items, className = "" }: { title: string; note?: string; items: NumberTile[]; className?: string }) {
  return (
    <div className={className} data-reveal>
      <h3 className="text-center font-display text-2xl font-bold sm:text-3xl">{title}</h3>
      <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
        {items.map(({ Icon, value, suffix, text }) => (
          <li key={text} className="tile card-hover p-4 max-md:last:col-span-2 sm:p-5">
            <span className="tile-icon size-11"><Icon className="size-6" aria-hidden /></span>
            <p className="mt-4 font-display text-3xl font-bold lining-nums text-navy">{typeof value === "number" ? <CountUp to={value} suffix={suffix} /> : value}</p>
            <p className="mt-1.5 text-sm text-ink">{text}</p>
          </li>
        ))}
      </ul>
      {note && <p className="mt-3 text-center text-xs text-muted">{note}</p>}
    </div>
  );
}
