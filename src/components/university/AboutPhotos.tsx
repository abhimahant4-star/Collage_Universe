import Image from "next/image";
import { GraduationCap, MapPin } from "lucide-react";
import type { CampusPhoto } from "./CampusFade";

/** Large campus photo in a gold corner frame, a second photo over its corner and the programme count on a navy tile. */
export default function AboutPhotos({ photos, count, place }: { photos: CampusPhoto[]; count: number; place: string }) {
  const [main, inset] = photos;
  const crop = (p: CampusPhoto) => (p.cropCorner ? "origin-bottom-right scale-[1.22]" : "");
  return (
    <div className="relative isolate mx-auto w-full max-w-xl pb-14 pl-3 pt-3 sm:pb-20 sm:pl-4 sm:pt-4">
      <span className="absolute left-0 top-0 -z-10 h-2/3 w-2/3 rounded-tl-[2rem] border-l-4 border-t-4 border-gold" aria-hidden />
      <span className="absolute -right-3 bottom-4 -z-10 h-1/2 w-1/2 rounded-3xl [background-image:radial-gradient(var(--color-gold)_1.4px,transparent_1.6px)] [background-size:16px_16px] max-sm:right-0" aria-hidden />
      <div className="group relative aspect-[5/4] overflow-hidden rounded-3xl shadow-[var(--shadow-lift)]">
        <Image src={main.src} alt={main.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" style={{ objectPosition: main.position }} className={`object-cover ${crop(main)}`} />
        <span className="absolute inset-x-0 top-0 h-24 bg-linear-to-b from-navy-900/60 to-transparent" aria-hidden />
        <p className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-navy shadow-md">
          <MapPin className="size-3.5 text-royal" aria-hidden /> {place}
        </p>
      </div>
      {inset && (
        <div className="absolute bottom-0 right-3 aspect-[4/3] w-[42%] sm:w-[46%] overflow-hidden rounded-2xl border-4 border-white shadow-[var(--shadow-lift)] sm:right-5">
          <Image src={inset.src} alt={inset.alt} fill sizes="(min-width: 1024px) 20vw, 50vw" style={{ objectPosition: inset.position }} className={`object-cover ${crop(inset)}`} />
        </div>
      )}
      <p className="absolute bottom-4 left-0 flex items-center gap-2.5 rounded-2xl border-b-4 border-gold bg-navy px-3.5 py-3 text-white shadow-[var(--shadow-lift)] sm:bottom-8 sm:px-5 sm:py-4">
        <GraduationCap className="size-7 shrink-0 text-gold sm:size-9" aria-hidden />
        <span>
          <span className="block text-2xl font-extrabold lining-nums leading-none sm:text-3xl">{count}</span>
          <span className="mt-1 block text-xs font-semibold leading-tight text-slate-200">online programmes</span>
        </span>
      </p>
    </div>
  );
}
