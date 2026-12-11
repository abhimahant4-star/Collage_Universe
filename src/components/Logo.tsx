import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";

/**
 * College Universe logo with a transparent background.
 * Light backgrounds: public/logos/college-universe-logo.png (navy + gold).
 * Navy backgrounds (`light`): public/logos/college-universe-logo-on-dark.png (white + gold).
 */
export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="group inline-flex shrink-0 items-center" aria-label={`${site.name} — home`}>
      <Image
        src={light ? "/logos/college-universe-logo-on-dark.png" : "/logos/college-universe-logo.png"}
        alt={`${site.name} — Learn, Grow, Achieve`}
        width={1445}
        height={375}
        priority={!light}
        quality={85}
        sizes={light ? "240px" : "(min-width: 640px) 216px, 170px"}
        className={`w-auto ${light ? "h-14" : "h-11 sm:h-14"}`}
      />
    </Link>
  );
}
