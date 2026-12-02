import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft, ChevronRight, CircleCheck, Download, Search } from "lucide-react";
import StatusBadge from "@/components/admin/StatusBadge";
import { getStats, getStore, STATUSES, STATUS_LABEL, type EnquiryQuery, type EnquiryStatus } from "@/lib/store";
import { colleges } from "@/data/colleges";
import { fmtDateTime } from "@/lib/format";

export const metadata: Metadata = { title: "Enquiries" };

type SP = Promise<Record<string, string | string[] | undefined>>;
const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
const PAGE_SIZE = 20;

export default async function EnquiriesPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const status = str(sp.status);
  const query: EnquiryQuery = {
    q: str(sp.q) || undefined,
    status: STATUSES.includes(status as EnquiryStatus) ? (status as EnquiryStatus) : undefined,
    college: str(sp.college) || undefined,
    from: str(sp.from) || undefined,
    to: str(sp.to) || undefined,
    page: Math.max(1, Number(str(sp.page)) || 1),
    pageSize: PAGE_SIZE,
  };

  const [{ items, total }, stats] = await Promise.all([getStore().list(query), getStats()]);
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const qs = (over: Record<string, string | number | undefined>) => {
    const p = new URLSearchParams();
    const base = { q: query.q, status: query.status, college: query.college, from: query.from, to: query.to, page: query.page };
    for (const [k, v] of Object.entries({ ...base, ...over })) if (v && !(k === "page" && v === 1)) p.set(k, String(v));
    const s = p.toString();
    return s ? `?${s}` : "";
  };
  const filtered = !!(query.q || query.college || query.from || query.to);

  return (
    <div className="mx-auto max-w-7xl">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold">Enquiries</h1>
          <p className="mt-1 text-muted">All admission enquiries submitted through the website forms.</p>
        </div>
        <a href={`/admin/enquiries/export${qs({ page: undefined })}`} className="btn-outline self-start">
          <Download className="size-4" aria-hidden /> Export CSV
        </a>
      </div>

      {sp.deleted === "1" && (
        <p role="status" className="mt-6 flex items-center gap-2 rounded-lg bg-green-50 px-4 py-3 text-sm text-success">
          <CircleCheck className="size-4" aria-hidden /> Enquiry deleted.
        </p>
      )}

      {/* Status tabs */}
      <nav aria-label="Filter by status" className="mt-6 overflow-x-auto">
        <ul className="flex gap-1 border-b border-line">
          {[{ key: "", label: "All", count: stats.total }, ...STATUSES.map((s) => ({ key: s, label: STATUS_LABEL[s], count: stats.byStatus[s] }))].map((t) => {
            const active = (query.status ?? "") === t.key;
            return (
              <li key={t.key || "all"}>
                <Link
                  href={`/admin/enquiries${qs({ status: t.key || undefined, page: 1 })}`}
                  aria-current={active ? "page" : undefined}
                  className={`-mb-px flex min-h-11 items-center gap-2 whitespace-nowrap border-b-2 px-3 text-sm font-medium ${active ? "border-royal text-royal" : "border-transparent text-muted hover:text-navy"}`}
                >
                  {t.label}
                  <span className={`rounded-full px-1.5 text-xs ${active ? "bg-royal-50" : "bg-white"}`}>{t.count}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Filters */}
      <form method="get" className="card mt-5 grid gap-3 p-4 sm:grid-cols-2 xl:grid-cols-[2fr_1.4fr_1fr_1fr_auto] xl:items-end">
        {query.status && <input type="hidden" name="status" value={query.status} />}
        <div>
          <label htmlFor="f-q" className="field-label">Search</label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" aria-hidden />
            <input id="f-q" name="q" defaultValue={query.q} className="field pl-9" placeholder="Name, mobile, email or reference" />
          </div>
        </div>
        <div>
          <label htmlFor="f-college" className="field-label">University</label>
          <select id="f-college" name="college" defaultValue={query.college ?? ""} className="field">
            <option value="">All universities</option>
            <option value="none">Not decided</option>
            {colleges.map((c) => <option key={c.slug} value={c.slug}>{c.shortName}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="f-from" className="field-label">From</label>
          <input id="f-from" name="from" type="date" defaultValue={query.from} className="field" />
        </div>
        <div>
          <label htmlFor="f-to" className="field-label">To</label>
          <input id="f-to" name="to" type="date" defaultValue={query.to} className="field" />
        </div>
        <div className="flex gap-2 sm:col-span-2 xl:col-span-1">
          <button type="submit" className="btn-primary flex-1">Apply</button>
          {filtered && <Link href={`/admin/enquiries${query.status ? `?status=${query.status}` : ""}`} className="btn-outline">Clear</Link>}
        </div>
      </form>

      <p className="mt-5 text-sm text-muted" aria-live="polite">
        {total} {total === 1 ? "enquiry" : "enquiries"}{filtered || query.status ? (total === 1 ? " matches your filters" : " match your filters") : ""}
      </p>

      {items.length ? (
        <>
          {/* Desktop table */}
          <div className="card mt-3 hidden overflow-x-auto xl:block">
            <table className="w-full text-sm">
              <thead className="bg-surface text-left text-xs uppercase tracking-wider text-muted">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">Student</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Interested in</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Received</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Status</th>
                  <th scope="col" className="px-4 py-3"><span className="sr-only">Open</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {items.map((e) => (
                  <tr key={e.id} className={`hover:bg-surface ${e.status === "new" ? "bg-royal-50/40" : ""}`}>
                    <td className="px-4 py-3">
                      <Link href={`/admin/enquiries/${e.id}`} className="font-semibold text-navy hover:text-royal">{e.name}</Link>
                      <span className="block text-muted">{e.mobile}{e.email ? ` · ${e.email}` : ""}</span>
                    </td>
                    <td className="max-w-xs px-4 py-3">
                      <span className="block truncate font-medium text-ink">{e.collegeName ?? "Not decided"}</span>
                      <span className="block truncate text-muted">{e.courseName ?? "—"}</span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-muted">{fmtDateTime(e.receivedAt)}</td>
                    <td className="px-4 py-3"><StatusBadge status={e.status} /></td>
                    <td className="px-4 py-3 text-right">
                      <Link href={`/admin/enquiries/${e.id}`} className="font-semibold text-royal hover:underline" aria-label={`Open enquiry from ${e.name}`}>View</Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <ul className="mt-3 grid gap-3 md:grid-cols-2 xl:hidden">
            {items.map((e) => (
              <li key={e.id}>
                <Link href={`/admin/enquiries/${e.id}`} className="card block p-4">
                  <div className="flex items-start justify-between gap-3">
                    <span className="font-semibold text-navy">{e.name}</span>
                    <StatusBadge status={e.status} />
                  </div>
                  <p className="mt-1 text-sm text-muted">{e.mobile}</p>
                  <p className="mt-2 text-sm text-ink">{e.collegeName ?? "Not decided"}{e.courseName ? ` — ${e.courseName}` : ""}</p>
                  <p className="mt-2 text-xs text-muted">{fmtDateTime(e.receivedAt)}</p>
                </Link>
              </li>
            ))}
          </ul>

          {pages > 1 && (
            <nav aria-label="Pagination" className="mt-6 flex items-center justify-between">
              <Link
                href={`/admin/enquiries${qs({ page: query.page! - 1 })}`}
                aria-disabled={query.page === 1}
                className={`btn-outline ${query.page === 1 ? "pointer-events-none opacity-50" : ""}`}
              >
                <ChevronLeft className="size-4" aria-hidden /> Previous
              </Link>
              <span className="text-sm text-muted">Page {query.page} of {pages}</span>
              <Link
                href={`/admin/enquiries${qs({ page: query.page! + 1 })}`}
                aria-disabled={query.page === pages}
                className={`btn-outline ${query.page === pages ? "pointer-events-none opacity-50" : ""}`}
              >
                Next <ChevronRight className="size-4" aria-hidden />
              </Link>
            </nav>
          )}
        </>
      ) : (
        <div className="card mt-3 p-10 text-center text-muted">
          {stats.total ? "No enquiries match these filters." : "No enquiries yet. They will appear here as soon as students submit a form on the website."}
        </div>
      )}
    </div>
  );
}
