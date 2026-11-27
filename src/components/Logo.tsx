import Link from "next/link";
import { site } from "@/data/site";
import CrestMark from "./CrestMark";

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="group inline-flex items-center gap-2.5" aria-label={`${site.name} — home`}>
      <CrestMark onDark={light} className="size-11" />
      <span className="leading-tight">
        <span className={`block font-display text-xl font-bold ${light ? "text-white" : "text-navy"}`}>{site.name}</span>
        <span className={`block text-[11px] font-medium uppercase tracking-[0.14em] ${light ? "text-slate-300" : "text-muted"}`}>
          {site.tagline}
        </span>
      </span>
    </Link>
  );
}
