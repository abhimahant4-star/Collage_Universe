import { alumniCompanies } from "@/data/alumni";
import Aurora from "./Aurora";
import ParticlesBg from "./ParticlesBg";
import { SectionHeading } from "./ui";

/** "Our Alumni Work At" — a wall of employer logos. */
export default function AlumniLogos({ text }: { text?: string }) {
  return (
    <section aria-label="Our alumni work at" className="section relative isolate overflow-hidden bg-tint">
      <Aurora />
      <ParticlesBg />
      <div className="container-x">
        <div data-reveal>
          <SectionHeading
            eyebrow="Placements & careers"
            title="Our Alumni Work At"
            text={text ?? "Learners from our partner universities have built careers with leading companies in India and abroad."}
          />
        </div>
        <ul className="mt-12 grid grid-cols-3 gap-3 sm:grid-cols-4 sm:gap-4 lg:grid-cols-6 xl:grid-cols-8">
          {alumniCompanies.map((c, i) => (
            <li
              key={c.file}
              data-reveal="zoom"
              style={{ "--reveal-delay": `${(i % 8) * 50}ms` } as React.CSSProperties}
              className="group grid h-20 place-items-center rounded-2xl bg-white px-4 shadow-[0_4px_18px_rgb(15_35_80/0.08)] ring-1 ring-line transition hover:-translate-y-1 hover:shadow-[var(--shadow-lift)] sm:h-24"
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- small static SVG logos */}
              <img src={`/logos/companies/${c.file}`} alt={c.name} loading="lazy" decoding="async" className="max-h-9 w-auto max-w-full object-contain transition group-hover:scale-105 sm:max-h-10" />
            </li>
          ))}
        </ul>
        <p className="mt-6 text-center text-xs text-muted">Company names and logos are trademarks of their respective owners and are shown for information only.</p>
      </div>
    </section>
  );
}
