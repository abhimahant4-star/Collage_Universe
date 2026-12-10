import { PageHero } from "@/components/ui";
import { heroPhoto } from "@/data/images";
import { photosFor } from "@/data/photoPlan";
import ParticlesBg from "@/components/ParticlesBg";
import Aurora from "@/components/Aurora";

/** Shared layout for the Privacy Policy and Terms pages. */
export default function LegalPage({ title, sections }: { title: string; sections: { h: string; p: string }[] }) {
  return (
    <>
      <PageHero title={title} image={photosFor(/privacy/i.test(title) ? "legal:privacy" : "legal:terms").list("hero").map((id) => heroPhoto(id))}
        captions={[
          { title: "Your privacy matters", text: "How we collect, use and protect the details you share with us." },
          { title: "Clear and transparent", text: "The terms that apply when you use this website and our counselling services." },
          { title: "Questions? We're here", text: "Contact our team any time if anything on this page is unclear." },
        ]} crumbs={[{ label: "Home", href: "/" }, { label: title }]} />
      <section className="section relative isolate overflow-hidden bg-tint">
        <Aurora />
        <ParticlesBg />
        <div data-reveal className="container-x max-w-3xl rounded-3xl bg-white/80 py-10 shadow-[var(--shadow-card)] backdrop-blur sm:px-10">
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
