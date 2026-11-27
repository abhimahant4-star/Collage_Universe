import { PageHero } from "@/components/ui";
import { imageUrl } from "@/data/colleges";

/** Shared layout for the Privacy Policy and Terms pages. */
export default function LegalPage({ title, sections }: { title: string; sections: { h: string; p: string }[] }) {
  return (
    <>
      <PageHero title={title} image={imageUrl("1521587760476-6c12a4b040da")} crumbs={[{ label: "Home", href: "/" }, { label: title }]} />
      <section className="section">
        <div className="container-x max-w-3xl">
          <p className="rounded-lg border border-gold/40 bg-gold-50 px-4 py-3 text-sm text-ink">
            Placeholder text — have this page reviewed and replaced with your organisation&apos;s actual {title.toLowerCase()} before going live.
          </p>
          <div className="mt-10 space-y-8">
            {sections.map((s) => (
              <div key={s.h}>
                <h2 className="font-display text-2xl font-semibold">{s.h}</h2>
                <p className="mt-3 text-muted">{s.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
