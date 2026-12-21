import Navbar, { type NavCourse, type NavUniversity } from "@/components/Navbar";
import Footer from "@/components/Footer";
import { colleges } from "@/data/colleges";
import { hasProgrammePages, programmeHref, programmes } from "@/data/programmes";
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

/** One entry per programme, linked to its own page where there is one. */
const navCourses: NavCourse[] = programmes.flatMap((pg) => {
  const offers = colleges.flatMap((u) => u.courses.filter((c) => pg.courseIds.includes(c.id)).map((c) => ({ slug: u.slug, c })));
  if (!offers.length) return [];
  const main = offers.find((o) => hasProgrammePages(o.slug)) ?? offers[0];
  const course = offers.find((o) => o.c.id === pg.courseIds[0])?.c ?? main.c;
  return [{ href: programmeHref(main.slug, main.c.id), short: course.short, name: course.name, level: course.level }];
});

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
      <Navbar universities={navUniversities} courses={navCourses} />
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
