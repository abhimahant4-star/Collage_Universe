import Image from "next/image";

/**
 * College Universe crest (gold shield), cut from the main logo, transparent background.
 * Source file: public/logos/college-universe-crest.png
 * `onDark` is kept for older call sites; the crest reads well on light and dark.
 */
export default function CrestMark({ className = "size-11" }: { onDark?: boolean; className?: string }) {
  return (
    <Image
      src="/logos/college-universe-crest.png"
      alt=""
      aria-hidden
      width={322}
      height={370}
      quality={85}
      sizes="64px"
      className={`shrink-0 object-contain ${className}`}
    />
  );
}
