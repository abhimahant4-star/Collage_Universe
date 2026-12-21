import Image from "next/image";
import type { CampusPhoto } from "./CampusFade";

/** Two overlapping campus photos with the number of programmes on a navy tile. */
export default function AboutPhotos({ photos, count }: { photos: CampusPhoto[]; count: number }) {
  const [main, inset] = photos;
  const crop = (p: CampusPhoto) => (p.cropCorner ? "origin-bottom-right scale-[1.22]" : "");
  return (
    <div className="relative mx-auto w-full max-w-xl pb-10 pr-6 sm:pb-14 sm:pr-10">
      <span className="absolute bottom-4 right-0 -z-10 h-4/5 w-2/3 rounded-3xl bg-gold/15 [background-image:radial-gradient(var(--color-gold)_1.2px,transparent_1.4px)] [background-size:16px_16px]" aria-hidden />
      <div className="relative aspect-[5/4] overflow-hidden rounded-3xl shadow-[var(--shadow-card)]">
        <Image src={main.src} alt={main.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" style={{ objectPosition: main.position }} className={`object-cover ${crop(main)}`} />
      </div>
      {inset && (
        <div className="absolute bottom-0 right-0 aspect-[4/3] w-1/2 overflow-hidden rounded-2xl border-4 border-white shadow-[var(--shadow-lift)]">
          <Image src={inset.src} alt={inset.alt} fill sizes="(min-width: 1024px) 20vw, 50vw" style={{ objectPosition: inset.position }} className={`object-cover ${crop(inset)}`} />
        </div>
      )}
      <p className="absolute bottom-4 left-5 rounded-2xl bg-navy px-5 py-3 text-white shadow-[var(--shadow-lift)] sm:bottom-7">
        <span className="block font-display text-3xl font-bold lining-nums leading-none text-gold">{count}</span>
        <span className="mt-1 block text-xs font-semibold">online programmes</span>
      </p>
    </div>
  );
}
