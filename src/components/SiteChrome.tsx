import Navbar, { type NavUniversity } from "@/components/Navbar";
import Footer from "@/components/Footer";
import { colleges } from "@/data/colleges";
import { inr } from "@/lib/format";
import ScrollReveal from "./ScrollReveal";
import MobileActionBar from "./MobileActionBar";
import FloatingActions from "./FloatingActions";

const navUniversities: NavUniversity[] = colleges.map((c) => ({
  href: `/universities/${c.slug}`,
  name: c.name,
  shortName: c.shortName,
  city: `${c.city}, ${c.state}`,
  logo: c.logo,
  logoTag: c.logoTag,
  programmes: c.courses.length,
  fee: c.minSemesterFee ? inr(c.minSemesterFee) : undefined,
}));

/** Public website chrome: header, footer and skip link. */
export default function SiteChrome({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-navy focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <Navbar universities={navUniversities} />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
      <div className="h-14 lg:hidden" aria-hidden />
      <MobileActionBar />
      <FloatingActions />
      <ScrollReveal />
    </>
  );
}
