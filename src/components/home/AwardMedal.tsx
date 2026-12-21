import { useId } from "react";

const R = 100;
/** Scalloped seal edge: 24 soft points around the circle. */
const seal = Array.from({ length: 96 }, (_, i) => {
  const a = (i / 96) * Math.PI * 2;
  const r = R - 5 + 5 * Math.cos(a * 24);
  return `${i ? "L" : "M"}${(R + r * Math.sin(a)).toFixed(1)} ${(R - r * Math.cos(a)).toFixed(1)}`;
}).join("") + "Z";

/** Award-style seal for the one number a slide is about, with the caption on a ribbon across it. */
export default function AwardMedal({ top, value, suffix, bottom, accent, className = "" }: { top: string; value: string; suffix?: string; bottom: string; accent: string; className?: string }) {
  const long = (value + (suffix ?? "")).length > 2;
  const id = `medal${useId().replace(/\W/g, "")}`;
  return (
    <div className={`relative aspect-square w-52 drop-shadow-[0_18px_28px_rgb(12_28_49/0.35)] xl:w-60 ${className}`}>
      <svg viewBox="0 0 200 200" className="absolute inset-0 size-full" aria-hidden>
        <defs>
          <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fff1c4" /><stop offset="0.35" stopColor="#f4b942" /><stop offset="0.65" stopColor="#c98a14" /><stop offset="1" stopColor="#ffe08a" />
          </linearGradient>
          <radialGradient id={`${id}-c`} cx="0.35" cy="0.25" r="0.95">
            <stop offset="0" stopColor={`color-mix(in srgb, ${accent} 78%, white)`} /><stop offset="0.55" stopColor={accent} /><stop offset="1" stopColor={`color-mix(in srgb, ${accent} 70%, black)`} />
          </radialGradient>
        </defs>
        <path d={seal} fill={`url(#${id}-g)`} />
        <circle cx="100" cy="100" r="84" fill={`url(#${id}-c)`} />
        <circle cx="100" cy="100" r="78" fill="none" stroke="#f4b942" strokeWidth="1.2" strokeDasharray="2 3.5" />
      </svg>
      <div className="absolute inset-x-[16%] bottom-[33%] top-[13%] flex flex-col items-center justify-end text-center text-white">
        <p className="max-w-28 text-balance text-xs font-bold uppercase leading-tight tracking-wide">{top}</p>
        <p className={`mt-1 whitespace-nowrap font-black leading-none tracking-tight text-gold [text-shadow:0_3px_0_rgb(0_0_0/0.22)] ${long ? "text-5xl xl:text-6xl" : "text-7xl xl:text-[5.5rem]"}`}>
          {value}
          {suffix && <span className="align-super text-[0.5em]">{suffix}</span>}
        </p>
      </div>
      {/* Ribbon */}
      <div className="absolute -inset-x-3 bottom-[14%]">
        <span className="absolute -bottom-2 left-0 h-4 w-6 -skew-y-12 bg-gold-600 brightness-75" aria-hidden />
        <span className="absolute -bottom-2 right-0 h-4 w-6 skew-y-12 bg-gold-600 brightness-75" aria-hidden />
        <p className="relative rounded-sm bg-linear-to-r from-gold via-[#ffd877] to-gold px-2 py-2 text-center text-xs font-extrabold leading-tight text-navy xl:text-sm">{bottom}</p>
      </div>
      {/* Light passing over the seal */}
      <span className="medal-shine absolute inset-[5%] overflow-hidden rounded-full" aria-hidden />
    </div>
  );
}
