import Link from "next/link";
import { GraduationCap } from "lucide-react";
import { site } from "@/data/site";

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="group inline-flex items-center gap-2.5" aria-label={`${site.name} — home`}>
      <span className={`grid size-10 place-items-center rounded-xl ${light ? "bg-gold text-navy" : "bg-navy text-gold"}`}>
        <GraduationCap className="size-6" aria-hidden />
      </span>
      <span className="leading-tight">
        <span className={`block font-display text-xl font-bold ${light ? "text-white" : "text-navy"}`}>{site.name}</span>
        <span className={`block text-[11px] font-medium uppercase tracking-[0.14em] ${light ? "text-slate-300" : "text-muted"}`}>
          {site.tagline}
        </span>
      </span>
    </Link>
  );
}
