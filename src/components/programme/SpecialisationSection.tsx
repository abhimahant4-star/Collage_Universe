import Image from "next/image";
import { SectionHeading } from "@/components/ui";
import { delay, wrapCard, wrapRow } from "./shared";
import SpecialisationExplorer, { type Specialisation } from "./SpecialisationExplorer";

/** Specialisations: an explorer when the elective subjects are known, photo cards when only the names are. */
export default function SpecialisationSection({ name, items }: { name: string; items: Specialisation[] }) {
  const detailed = items.every((s) => s.electives.length);
  return (
    <section id="specialisations" className="section scroll-mt-14 bg-tint">
      <div className="container-x">
        <div data-reveal><SectionHeading eyebrow={`${items.length} specialisations`} title={`Pick your ${name} specialisation`} text={detailed ? "Choose an area to see the elective subjects you will study." : "Choose the area that matches your career goal."} /></div>
        {detailed ? (
          <div data-reveal><SpecialisationExplorer items={items} /></div>
        ) : (
          <ul className={wrapRow}>
            {items.map((s, i) => (
              <li key={s.name} data-reveal style={delay(i % 3)} className={`group relative h-52 overflow-hidden rounded-2xl border-b-4 border-gold bg-navy shadow-[var(--shadow-card)] transition-shadow hover:shadow-[var(--shadow-lift)] ${wrapCard(items.length)}`}>
                <Image src={s.photo} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 80vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-linear-to-t from-navy-900/95 via-navy-900/35 to-transparent" aria-hidden />
                <span className="absolute left-4 top-4 grid size-10 place-items-center rounded-full bg-gold font-extrabold lining-nums text-navy shadow" aria-hidden>{i + 1}</span>
                <h3 className="absolute inset-x-5 bottom-4 text-lg font-bold leading-snug text-white">{s.name}</h3>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
