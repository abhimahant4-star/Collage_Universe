/* eslint-disable @next/next/no-img-element -- official recognition logos */
import Image from "next/image";
import { GraduationCap } from "lucide-react";
import { imageUrl } from "@/data/colleges";

const items = [
  {
    key: "ugc",
    photo: "1635246550194-11af93a2763f",
    title: "UGC Entitled",
    text: "Online degrees under UGC regulations",
    mark: <img src="/logos/ugc.png" alt="University Grants Commission (UGC) logo" className="h-10 w-auto max-w-full object-contain sm:h-12" />,
  },
  {
    key: "naac",
    photo: "1544456203-0af5a69f5789",
    title: "NAAC Accredited",
    text: "Partner universities up to A++ grade",
    mark: (
      <span className="flex h-full items-center gap-2">
        <img src="/logos/naac.png" alt="National Assessment and Accreditation Council (NAAC) logo" className="h-10 w-auto sm:h-12" />
        <span className="rounded-md bg-gold px-1.5 py-0.5 text-sm font-black leading-none text-navy" aria-label="Grade A plus plus">A++</span>
      </span>
    ),
  },
  {
    key: "nirf",
    photo: "1635246500840-4e3358bcd50d",
    title: "NIRF Ranked",
    text: "Partner universities ranked by NIRF",
    mark: <img src="/logos/nirf.png" alt="National Institutional Ranking Framework (NIRF) logo" className="h-10 w-auto max-w-full object-contain sm:h-12" />,
  },
  {
    key: "wes",
    photo: "1790339614314-9514a4e40628",
    title: "WES Support",
    text: "Degree evaluation for USA & Canada",
    mark: <img src="/logos/wes.svg" alt="World Education Services (WES) logo" className="h-10 w-auto max-w-full object-contain sm:h-12" />,
  },
  {
    key: "ugpg",
    photo: "1682962232755-f1d051ddb638",
    title: "UG & PG Degrees",
    text: "Bachelor's, master's & diploma programmes",
    mark: (
      <span className="flex h-full items-center gap-1.5 text-navy" role="img" aria-label="UG and PG programmes">
        <GraduationCap className="size-6 text-royal" aria-hidden />
        <span className="font-display text-xl font-black">UG &amp; PG</span>
      </span>
    ),
  },
];

/** Small band of recognition highlights: UGC, NAAC, NIRF, WES and UG & PG. */
export default function RecognitionStrip({ photos = [] }: { photos?: string[] }) {
  return (
    <section aria-label="Recognition and approvals" className="relative bg-[#eef3ff] pb-4 pt-12 sm:pt-14">
      <div className="container-x">
        <p data-reveal className="text-center font-display text-2xl font-bold text-navy sm:text-3xl">
          Recognised, accredited &amp; <span className="text-royal">trusted</span>
        </p>
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-5">
          {items.map((it, i) => (
            <li
              key={it.key}
              data-reveal
              style={{ "--reveal-delay": `${i * 80}ms` } as React.CSSProperties}
              className={`card card-hover group relative overflow-hidden ${it.key === "wes" ? "ring-2 ring-gold" : ""} ${i === items.length - 1 ? "col-span-2 lg:col-span-1" : ""}`}
            >
              <div className="relative h-24 overflow-hidden sm:h-28">
                <Image src={imageUrl(photos[i] ?? it.photo)} alt="" fill sizes="(min-width: 1024px) 20vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-linear-to-t from-navy/70 to-navy/10" aria-hidden />
              </div>
              <div className="relative -mt-8 px-3 pb-4 text-center sm:px-4 sm:pb-5">
                <span className="mx-auto grid h-14 w-36 max-w-full place-items-center rounded-xl bg-white p-2 shadow-lg ring-1 ring-line sm:h-16">
                  {it.mark}
                </span>
                <h3 className="mt-3 text-sm font-bold text-navy sm:text-base">{it.title}</h3>
                <p className="mt-0.5 text-xs text-muted sm:text-sm">{it.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
