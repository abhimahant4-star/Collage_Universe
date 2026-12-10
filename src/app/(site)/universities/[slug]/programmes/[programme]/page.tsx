import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProgrammeDetail from "@/components/ProgrammeDetail";
import { colleges, getCollege } from "@/data/colleges";
import { getProgramme, hasProgrammePages, programmes } from "@/data/programmes";

type Params = Promise<{ slug: string; programme: string }>;

export const dynamicParams = false;

/** One page per programme a university actually offers. */
export function generateStaticParams() {
  return colleges.filter((u) => hasProgrammePages(u.slug)).flatMap((u) =>
    programmes
      .filter((p) => p.courseIds.some((id) => u.courses.some((c) => c.id === id)))
      .map((p) => ({ slug: u.slug, programme: p.slug })),
  );
}

async function load(params: Params) {
  const { slug, programme } = await params;
  const uni = getCollege(slug);
  const p = getProgramme(programme);
  if (!uni || !hasProgrammePages(uni.slug) || !p || !p.courseIds.some((id) => uni.courses.some((c) => c.id === id))) return null;
  return { uni, p };
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const d = await load(params);
  if (!d) return {};
  const title = `${d.p.title} at ${d.uni.name} — Fees, Syllabus & Admission`;
  const description = `${d.p.tagline} See ${d.uni.shortName} fees, the semester-wise syllabus, career options and apply with free counselling.`;
  const url = `/universities/${d.uni.slug}/programmes/${d.p.slug}`;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, images: [{ url: d.uni.image }] } };
}

/** Programme page limited to one university (opened from that university's page). */
export default async function UniversityProgrammePage({ params }: { params: Params }) {
  const d = await load(params);
  if (!d) notFound();
  return <ProgrammeDetail p={d.p} uni={d.uni} />;
}
