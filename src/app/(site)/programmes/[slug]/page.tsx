import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProgrammeDetail from "@/components/ProgrammeDetail";
import { imageUrl } from "@/data/colleges";
import { getProgramme, programmes } from "@/data/programmes";

type Params = Promise<{ slug: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return programmes.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const p = getProgramme((await params).slug);
  if (!p) return {};
  const title = `${p.title} — Fees, Syllabus, Eligibility & Admission`;
  const description = `${p.tagline} Compare fees from partner universities, see the semester-wise syllabus, career options and apply with free counselling.`;
  return { title, description, alternates: { canonical: `/programmes/${p.slug}` }, openGraph: { title, description, url: `/programmes/${p.slug}`, images: [{ url: imageUrl(p.hero) }] } };
}

/** All-university programme page (from the navbar / Programmes list). */
export default async function ProgrammePage({ params }: { params: Params }) {
  const p = getProgramme((await params).slug);
  if (!p) notFound();
  return <ProgrammeDetail p={p} />;
}
