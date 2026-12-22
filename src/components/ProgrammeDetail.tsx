import HarvardCertificate, { hasHarvardCertificate } from "@/components/HarvardCertificate";
import CareersSection from "@/components/programme/CareersSection";
import FeesSection from "@/components/programme/FeesSection";
import HighlightsSection from "@/components/programme/HighlightsSection";
import KnowMoreSection from "@/components/programme/KnowMoreSection";
import OptionsSection from "@/components/programme/OptionsSection";
import OverviewSection from "@/components/programme/OverviewSection";
import RelatedProgrammes from "@/components/programme/RelatedProgrammes";
import SpecialisationSection from "@/components/programme/SpecialisationSection";
import SyllabusSection from "@/components/programme/SyllabusSection";
import AdmissionSection from "@/components/university/AdmissionSection";
import ApplySection from "@/components/university/ApplySection";
import FaqSection from "@/components/university/FaqSection";
import ProgrammeHero from "@/components/university/ProgrammeHero";
import SectionNav from "@/components/university/SectionNav";
import { lookFor } from "@/components/university/UniversityHero";
import { imageUrl, type College } from "@/data/colleges";
import { courseById as getCourse } from "@/data/courses";
import { cuOverview } from "@/data/cuOverview";
import { cuProgrammes } from "@/data/cuProgrammes";
import { heroPhoto } from "@/data/images";
import { photosFor } from "@/data/photoPlan";
import { programmes, type ProgrammeContent } from "@/data/programmes";
import { knowMoreFor, specialisationsFor, whoFor } from "@/data/programmeSections";
import { photoFor } from "@/data/visuals";
import { inr } from "@/lib/format";

/** Shown elsewhere on the page in more detail, so left out of "Know more". */
const COVERED = ["Ideal Candidates", "Eligibility Criteria", "Documents Required", "Admission Process"];
const lowest = (n: (number | undefined)[]) => {
  const known = n.filter((x): x is number => !!x);
  return known.length ? Math.min(...known) : undefined;
};

/** Course page of one university. */
export default function ProgrammeDetail({ p, uni }: { p: ProgrammeContent; uni: College }) {
  const base = getCourse(p.courseIds[0]);
  // The course and its other version (for example with extra certificates)
  const offers = p.courseIds.flatMap((id) => uni.courses.filter((c) => c.id === id));
  const minSem = lowest(offers.map((c) => c.fees?.semester));
  const minEbd = lowest(offers.map((c) => c.fees?.ebd?.semester));
  const duration = offers[0].duration;
  const short = p.title.replace(/^Online /, "");
  const variants = p.variants?.filter((v) => offers.some((c) => c.id === v.courseId)) ?? [];

  // Photos come from the site-wide photo plan (no repeats on this page)
  const PH = photosFor(`prog:${uni.slug}:${p.slug}`);
  const pic = (slot: string, i: number, fallback: string) => imageUrl(PH.list(slot)[i] ?? fallback);

  // Chandigarh University publishes detailed programme facts, used only on CU pages
  const cu = uni.slug === "cu-online" ? cuProgrammes[p.slug] : undefined;
  const ov = uni.slug === "cu-online" ? cuOverview[p.slug] : undefined;
  const specs = specialisationsFor(cu, cuProgrammes[p.slug], true, base.specialisations ?? []);
  const semesters: { title: string; credits?: number; subjects: { name: string; credits?: number }[] }[] =
    cu?.curriculum.length ? cu.curriculum : p.curriculum.map((c) => ({ title: c.title, subjects: c.subjects.map((name) => ({ name })) }));
  const credits = semesters.reduce((n, c) => n + (c.credits ?? 0), 0);
  const sections = knowMoreFor(cu, base.level);
  const careers = cu?.careers.length
    ? cu.careers.map((c, i) => ({ role: c.role, text: "", photo: pic("careers", i, photoFor(c.role)), salary: c.salary }))
    : p.careers.map((c, i) => ({ role: c.role, text: c.text, photo: pic("careers", i, c.image) }));

  // The shared texts say "weekend exams"; universities with on-demand exams get the matching wording
  const onDemand = lookFor(uni).exams === "On demand";
  const say = (t: string) => (onDemand
    ? t.replace("Exams on weekends", "On-demand exams")
        .replace("proctored exams on Saturdays and Sundays, so you never need to take leave", "proctored exams you can sit when you feel prepared, instead of waiting for a fixed date sheet")
        .replace("proctored, usually on weekends", "proctored, and you can take them on demand when you feel prepared")
        .replace("attend exams on weekends", "take exams on demand")
        .replace("take exams on weekends", "take exams on demand")
    : t);

  const semesterCount = duration.match(/(\d+) semesters?/)?.[1];
  const figures = cu?.stats.length
    ? cu.stats.map((s) => ({ value: s.split(" ")[0], label: s.split(" ").slice(1).join(" ") }))
    : [
        { value: String(parseInt(duration, 10)), label: "Years" },
        ...(semesterCount ? [{ value: semesterCount, label: "Semesters" }] : []),
        { value: "100%", label: "Online" },
      ];
  const eligibility = cu?.eligibility || base.eligibility;
  const related = programmes
    .filter((x) => x.slug !== p.slug && x.courseIds.some((id) => uni.courses.some((c) => c.id === id)))
    .slice(0, 3)
    .map((r, i) => {
      const list = uni.courses.filter((c) => r.courseIds.includes(c.id));
      return {
        href: `/universities/${uni.slug}/programmes/${r.slug}`,
        title: r.title,
        tagline: r.tagline,
        photo: pic("related", i, r.hero),
        duration: list[0].duration.replace(/\s*\(.*/, ""),
        level: list[0].level,
        fee: lowest(list.map((c) => c.fees?.ebd?.semester ?? c.fees?.semester)),
      };
    });
  const harvard = uni.slug === "cu-online" && hasHarvardCertificate(p.slug);
  const nav: [string, string][] = [
    ["overview", "Overview"],
    ["highlights", "Highlights"],
    ...(variants.length > 1 ? [["options", "Options"] as [string, string]] : []),
    ["curriculum", "Syllabus"],
    ...(specs.length ? [["specialisations", "Specialisations"] as [string, string]] : []),
    ["fees", "Fees"],
    ["know-more", "Know more"],
    ["careers", "Careers"],
    ["admission", "Admission"],
    ["faq", "FAQ"],
  ];

  return (
    <>
      <ProgrammeHero
        uni={uni}
        title={p.title}
        crumb={short}
        tagline={p.tagline}
        points={ov?.points ?? p.points}
        photo={heroPhoto(PH.one("hero") ?? p.hero)}
        duration={duration}
        level={base.level}
        credits={credits}
        fee={minSem}
        earlyBird={minEbd}
      />
      <SectionNav name={offers[0].short} sections={nav} />

      <OverviewSection
        uni={uni}
        heading={ov?.heading ?? `Your path to a recognised online ${short}`}
        text={(ov?.text ?? p.overview).map(say)}
        points={ov?.points ?? p.points}
        eligibility={eligibility}
        figures={figures}
      />
      <HighlightsSection
        title={p.title}
        highlights={p.highlights.map((h) => ({ title: say(h.title), text: say(h.text) }))}
        skills={p.skills}
        who={cu?.sections.find((s) => s.heading === "Ideal Candidates")?.labels ?? whoFor(base.level)}
      />
      {variants.length > 1 && (
        <OptionsSection
          name={short}
          options={variants.map((v, i) => ({ id: v.courseId, label: v.label, badge: v.badge, summary: v.summary, extras: v.extras, photo: pic("options", i, v.image), fees: offers.find((c) => c.id === v.courseId)?.fees }))}
        />
      )}
      <SyllabusSection title={p.title} semesters={semesters} credits={credits} source={cu?.curriculum.length ? cu.source : undefined} />
      {specs.length > 0 && <SpecialisationSection name={short} items={specs.map((s, i) => ({ ...s, photo: pic("specs", i, photoFor(s.name, i)) }))} />}
      <FeesSection title={p.title} uni={uni} tint={!specs.length} offers={offers.map((c) => ({ id: c.id, name: c.short, duration: c.duration, fees: c.fees }))} />
      {harvard && <HarvardCertificate />}
      <KnowMoreSection title={p.title} tint={harvard || specs.length > 0} groups={sections.filter((s) => !COVERED.includes(s.heading)).map((s) => ({ heading: s.heading, labels: s.labels.filter((l) => !/^here.s what you get/i.test(l)).map(say) }))} />
      <CareersSection title={p.title} careers={careers} source={!!cu?.careers.length} />
      <AdmissionSection
        eyebrow="Admission process"
        title={`How to apply for the ${p.title}`}
        admission={{ ...uni.admission, eligibility: eligibility.split(/(?<=[a-z)]\.)\s+(?=[A-Z])/) }}
      />
      <ApplySection
        college={uni}
        programme={{
          title: p.title,
          courseId: offers[0].id,
          facts: [
            { value: duration.replace(/\s*\(.*/, ""), label: "course length" },
            ...(minSem ? [{ value: inr(minEbd ?? minSem), label: minEbd ? "per semester, early bird" : "per semester" }] : []),
            { value: "Free", label: "counselling" },
          ],
        }}
      />
      <FaqSection about={`the ${p.title}`} items={p.faqs.map((f) => ({ q: f.q, a: say(f.a) }))} />
      {related.length > 0 && <RelatedProgrammes items={related} uniName={uni.shortName} />}
    </>
  );
}
