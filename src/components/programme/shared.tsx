import type { LucideIcon } from "lucide-react";

export const delay = (i: number, step = 90) => ({ "--reveal-delay": `${i * step}ms` }) as React.CSSProperties;

/** Centred rows of cards: picks 3 or 4 in a row so that no card is left alone on the last line. */
export const wrapRow = "swipe-row mt-10 sm:flex sm:flex-wrap sm:justify-center sm:gap-5";
export const wrapCard = (n: number) => `sm:w-[calc(50%-0.625rem)] ${n === 4 || n === 7 || n === 8 ? "lg:w-[calc(25%-0.9375rem)]" : "lg:w-[calc(33.333%-0.834rem)]"}`;

/** Soft rings in the corner of a navy panel. */
export function Rings({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 400 400" className={`absolute -z-10 text-white/[0.06] ${className}`} fill="none" stroke="currentColor" strokeWidth="26" aria-hidden>
      <circle cx="200" cy="200" r="60" /><circle cx="200" cy="200" r="120" /><circle cx="200" cy="200" r="180" />
    </svg>
  );
}

/** Navy title bar with a gold line, used on top of list cards. */
export function BarTitle({ Icon, children }: { Icon: LucideIcon; children: React.ReactNode }) {
  return (
    <h3 className="flex items-center gap-3 border-b-[3px] border-gold bg-linear-to-r from-navy to-navy-700 px-5 py-4 text-lg font-bold text-white">
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/10 text-gold ring-1 ring-white/20"><Icon className="size-5" aria-hidden /></span>
      {children}
    </h3>
  );
}
