import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarDays, Inbox, Sparkles, TrendingUp } from "lucide-react";
import StatusBadge, { STATUS_DOT } from "@/components/admin/StatusBadge";
import { getStats, getStore, STATUSES, STATUS_LABEL } from "@/lib/store";
import { timeAgo } from "@/lib/format";

export const metadata: Metadata = { title: "Dashboard" };

export default async function Dashboard() {
  const [stats, recent] = await Promise.all([getStats(), getStore().list({ pageSize: 8 })]);

  const cards = [
    { label: "Total enquiries", value: stats.total, Icon: Inbox, href: "/admin/enquiries" },
    { label: "New (not contacted)", value: stats.byStatus.new, Icon: Sparkles, href: "/admin/enquiries?status=new", accent: true },
    { label: "Received today", value: stats.today, Icon: CalendarDays, href: "/admin/enquiries" },
    { label: "Last 7 days", value: stats.last7Days, Icon: TrendingUp, href: "/admin/enquiries" },
  ];
  const maxCollege = Math.max(1, ...stats.byCollege.map((c) => c.count));

  return (
    <div className="mx-auto max-w-6xl">
      <h1 className="font-display text-3xl font-bold">Dashboard</h1>
      <p className="mt-1 text-muted">Overview of admission enquiries submitted on the website.</p>

      <ul className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {cards.map(({ label, value, Icon, href, accent }) => (
          <li key={label}>
            <Link href={href} className={`card card-hover flex h-full flex-col p-5 ${accent ? "border-gold bg-gold-50" : ""}`}>
              <Icon className={`size-5 ${accent ? "text-gold-600" : "text-royal"}`} aria-hidden />
              <span className="mt-3 font-display text-3xl font-bold text-navy">{value}</span>
              <span className="mt-1 text-sm text-muted">{label}</span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <section className="card overflow-hidden" aria-labelledby="recent-h">
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <h2 id="recent-h" className="text-lg font-semibold">Latest enquiries</h2>
            <Link href="/admin/enquiries" className="inline-flex items-center gap-1 text-sm font-semibold text-royal hover:underline">
              View all <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
          {recent.items.length ? (
            <ul className="divide-y divide-line">
              {recent.items.map((e) => (
                <li key={e.id}>
                  <Link href={`/admin/enquiries/${e.id}`} className="flex items-center gap-4 px-5 py-3.5 hover:bg-surface">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-royal-50 font-semibold text-royal" aria-hidden>
                      {e.name[0]?.toUpperCase()}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-semibold text-navy">{e.name}</span>
                      <span className="block truncate text-sm text-muted">{e.courseName ?? e.collegeName ?? "General enquiry"}</span>
                    </span>
                    <span className="hidden shrink-0 text-right sm:block">
                      <StatusBadge status={e.status} />
                      <span className="mt-1 block text-xs text-muted">{timeAgo(e.receivedAt)}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-5 py-10 text-center text-muted">No enquiries yet. They will appear here as soon as students submit the form.</p>
          )}
        </section>

        <div className="grid content-start gap-6">
          <section className="card p-5" aria-labelledby="status-h">
            <h2 id="status-h" className="text-lg font-semibold">By status</h2>
            <ul className="mt-4 grid gap-2">
              {STATUSES.map((s) => (
                <li key={s}>
                  <Link href={`/admin/enquiries?status=${s}`} className="flex items-center gap-3 rounded-lg px-2 py-2 hover:bg-surface">
                    <span className={`size-2.5 rounded-full ${STATUS_DOT[s]}`} aria-hidden />
                    <span className="flex-1 text-sm">{STATUS_LABEL[s]}</span>
                    <span className="font-semibold text-navy">{stats.byStatus[s]}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section className="card p-5" aria-labelledby="college-h">
            <h2 id="college-h" className="text-lg font-semibold">Top universities</h2>
            {stats.byCollege.length ? (
              <ul className="mt-4 grid gap-3">
                {stats.byCollege.slice(0, 6).map((c) => (
                  <li key={c.name}>
                    <div className="flex justify-between gap-3 text-sm">
                      <span className="truncate">{c.name}</span>
                      <span className="font-semibold text-navy">{c.count}</span>
                    </div>
                    <div className="mt-1.5 h-2 rounded-full bg-surface" aria-hidden>
                      <div className="h-2 rounded-full bg-royal" style={{ width: `${(c.count / maxCollege) * 100}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-sm text-muted">No data yet.</p>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
