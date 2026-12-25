import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";

/**
 * College Universe logo with a transparent background.
 * Light backgrounds: public/logos/college-universe-logo.png (navy + gold).
 * Navy backgrounds (`light`): public/logos/college-universe-logo-on-dark.png (white + gold).
 */
export default function Logo({ light = false, navbar = false }: { light?: boolean; /** Navbar size, loaded first */ navbar?: boolean }) {
  const small = navbar || !light;
  return (
    <Link href="/" className="group inline-flex shrink-0 items-center" aria-label={`${site.name} — home`}>
      <Image
        src={light ? "/logos/college-universe-logo-on-dark.png" : "/logos/college-universe-logo.png"}
        alt={`${site.name} — Learn, Grow, Achieve`}
        width={1445}
        height={375}
        priority={small}
        quality={85}
        sizes={small ? "(min-width: 640px) 216px, 170px" : "240px"}
        className={`w-auto ${small ? "h-11 sm:h-14" : "h-14"}`}
      />
    </Link>
  );
}
