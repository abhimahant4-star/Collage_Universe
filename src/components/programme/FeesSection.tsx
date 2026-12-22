import Link from "next/link";
import { ArrowRight, BadgePercent, CalendarDays, CalendarRange, GraduationCap, MessagesSquare, WalletCards } from "lucide-react";
import { SectionHeading } from "@/components/ui";
import type { College } from "@/data/colleges";
import type { FeeSet } from "@/data/courses";
import { inr } from "@/lib/format";
import { Rings } from "./shared";

export type FeeOffer = { id: string; name: string; duration: string; fees?: FeeSet & { ebd?: FeeSet } };

const PLANS = [
  { key: "semester", label: "Per semester", Icon: CalendarDays },
  { key: "annual", label: "Per year", Icon: CalendarRange },
  { key: "total", label: "Full programme", Icon: GraduationCap },
] as const;

/** Three ways to pay for every version of the course, with the early bird saving worked out. */
export default function FeesSection({ title, uni, offers, tint }: { title: string; uni: College; offers: FeeOffer[]; tint?: boolean }) {
  const early = offers.some((o) => o.fees?.ebd);
  const notes = [
    { Icon: WalletCards, title: "Pay your way", text: "Per semester, per year or the full programme at once." },
    early
      ? { Icon: BadgePercent, title: "Early bird discount", text: "Applies when you deposit the fee early. Confirm yours with our counsellor." }
      : { Icon: BadgePercent, title: "Clear breakdown", text: "We share the complete fee details before you pay." },
    { Icon: MessagesSquare, title: "Free fee guidance", text: "A counsellor helps you pick the best-value option." },
  ];
  return (
    <section id="fees" className={`section scroll-mt-14 ${tint ? "bg-tint" : "bg-white"}`}>
      <div className="container-x">
        <div data-reveal><SectionHeading eyebrow="Fee structure" title={`${title} fees at ${uni.shortName}`} text="Choose how you want to pay: every semester, every year or for the full programme." /></div>
        <div className="mt-10 grid gap-6">
          {offers.map((o) => {
            const { fees } = o;
            const off = fees?.ebd?.total && fees.total ? Math.round((1 - fees.ebd.total / fees.total) * 100) : 0;
            return (
              <article key={o.id} data-reveal className="grid grid-cols-1 overflow-hidden rounded-3xl border border-line bg-white shadow-[var(--shadow-lift)] lg:grid-cols-[1fr_3fr]">
                <div className="relative isolate flex flex-col justify-center overflow-hidden bg-linear-to-br from-navy-900 via-navy to-royal/80 p-6 text-white max-lg:border-b-[3px] max-lg:border-gold lg:border-r-[3px] lg:border-gold">
                  <Rings className="-bottom-28 -right-28 size-72" />
                  <h3 className="font-display text-2xl font-bold leading-tight text-white">{o.name}</h3>
                  <p className="mt-1.5 text-sm text-slate-300">{o.duration}</p>
                  {off > 0 && <p className="mt-4 inline-flex w-fit items-center gap-2 rounded-full bg-gold px-3.5 py-1.5 text-sm font-extrabold lining-nums text-navy"><BadgePercent className="size-4" aria-hidden /> Save {off}% early</p>}
                </div>
                {fees ? (
                  <dl className="grid grid-cols-1 gap-3 p-3 min-[360px]:p-4 sm:grid-cols-3 sm:p-5">
                    {PLANS.map(({ key, label, Icon }) => {
                      const normal = fees[key];
                      const bird = fees.ebd?.[key];
                      const best = key === "total";
                      return (
                        <div key={key} className={`min-w-0 rounded-2xl border p-3 min-[360px]:p-4 max-sm:flex max-sm:items-center max-sm:justify-between max-sm:gap-3 lg:p-5 ${best ? "border-gold bg-gold-50" : "border-line bg-surface"}`}>
                          <dt className="flex items-center gap-2.5 text-sm font-bold text-navy"><span className={`grid size-9 shrink-0 place-items-center rounded-lg max-[359px]:hidden ${best ? "bg-gold text-navy" : "bg-navy text-gold"}`}><Icon className="size-[1.1rem]" aria-hidden /></span> {label}</dt>
                          <dd className="max-sm:text-right sm:mt-3">
                            <span className="block text-2xl font-extrabold lining-nums leading-none text-navy max-sm:text-xl sm:text-[1.35rem] lg:text-[1.7rem]">{bird || normal ? inr((bird ?? normal)!) : "On request"}</span>
                            {bird && normal ? (
                              <span className="mt-1.5 block text-xs leading-relaxed text-muted"><span className="max-sm:sr-only">Regular fee </span><s>{inr(normal)}</s><span className="block whitespace-nowrap font-bold text-success">You save {inr(normal - bird)}</span></span>
                            ) : null}
                          </dd>
                        </div>
                      );
                    })}
                  </dl>
                ) : <p className="grid place-items-center p-6 text-muted">Fees on request</p>}
              </article>
            );
          })}
        </div>

        <div data-reveal className="mt-6 grid gap-5 rounded-3xl border border-line bg-white p-5 shadow-[var(--shadow-card)] sm:p-6 lg:grid-cols-3 lg:gap-0 lg:divide-x lg:divide-line">
          {notes.map((n) => (
            <div key={n.title} className="flex items-start gap-3.5 lg:px-6 lg:first:pl-0 lg:last:pr-0">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gold text-navy shadow"><n.Icon className="size-5" aria-hidden /></span>
              <div><h3 className="font-bold text-navy">{n.title}</h3><p className="mt-0.5 text-sm leading-snug text-muted">{n.text}</p></div>
            </div>
          ))}
        </div>
        <div className="mt-5 flex flex-col items-center gap-3 text-center">
          <p className="max-w-3xl text-xs leading-relaxed text-muted">{early && "The large price is with the early bird discount. "}Fees are in Indian Rupees as per the latest structure from the university; administrative charges are extra. Please confirm before payment.</p>
          <Link href={`/universities/${uni.slug}#fees`} className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-royal hover:underline">See all charges and fee notes <ArrowRight className="size-4" aria-hidden /></Link>
        </div>
      </div>
    </section>
  );
}
