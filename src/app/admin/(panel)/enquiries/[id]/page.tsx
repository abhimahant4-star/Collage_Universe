import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Building2, Calendar, ExternalLink, GraduationCap, Mail, MessageCircle, MessageSquareText, Phone, StickyNote } from "lucide-react";
import StatusBadge from "@/components/admin/StatusBadge";
import { DeleteButton, StatusSelect } from "@/components/admin/EnquiryControls";
import { addNote } from "@/app/admin/actions";
import { getStore } from "@/lib/store";
import { fmtDateTime, timeAgo } from "@/lib/format";

export const metadata: Metadata = { title: "Enquiry" };

export default async function EnquiryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const e = await getStore().get(id);
  if (!e) notFound();

  const digits = e.mobile.replace(/\D/g, "");
  const wa = digits.length === 10 ? `91${digits}` : digits;
  const firstName = e.name.split(" ")[0];
  const waText = encodeURIComponent(
    `Hello ${firstName}, thank you for your admission enquiry${e.courseName ? ` about ${e.courseName}` : ""}${e.collegeName ? ` at ${e.collegeName}` : ""}.`,
  );

  const details = [
    { Icon: Building2, label: "College / University", value: e.collegeName ?? "Not decided", href: e.collegeSlug ? `/colleges/${e.collegeSlug}` : undefined },
    { Icon: GraduationCap, label: "Course", value: e.courseName ?? "Not decided" },
    { Icon: Calendar, label: "Received", value: `${fmtDateTime(e.receivedAt)} (${timeAgo(e.receivedAt)})` },
    { Icon: ExternalLink, label: "Submitted from page", value: e.source || "—", href: e.source?.startsWith("/") ? e.source : undefined },
  ];

  return (
    <div className="mx-auto max-w-5xl">
      <Link href="/admin/enquiries" className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-royal">
        <ArrowLeft className="size-4" aria-hidden /> All enquiries
      </Link>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold">{e.name}</h1>
          <p className="mt-1 font-mono text-sm text-muted">{e.reference}</p>
        </div>
        <StatusBadge status={e.status} />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <div className="grid content-start gap-6">
          <section className="card p-6" aria-labelledby="details-h">
            <h2 id="details-h" className="text-lg font-semibold">Enquiry details</h2>
            <dl className="mt-5 grid gap-5 sm:grid-cols-2">
              {details.map(({ Icon, label, value, href }) => (
                <div key={label} className="flex gap-3">
                  <Icon className="mt-0.5 size-5 shrink-0 text-royal" aria-hidden />
                  <div className="min-w-0">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-muted">{label}</dt>
                    <dd className="mt-0.5 break-words font-medium text-ink">
                      {href ? <a href={href} target="_blank" rel="noopener" className="text-royal hover:underline">{value}</a> : value}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
            <div className="mt-6 border-t border-line pt-5">
              <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted">
                <MessageSquareText className="size-4" aria-hidden /> Student&apos;s message
              </h3>
              <p className="mt-2 whitespace-pre-wrap text-ink">{e.message ?? <span className="text-muted">No message provided.</span>}</p>
            </div>
          </section>

          <section className="card p-6" aria-labelledby="notes-h">
            <h2 id="notes-h" className="flex items-center gap-2 text-lg font-semibold">
              <StickyNote className="size-5 text-gold-600" aria-hidden /> Follow-up notes
            </h2>
            {e.notes.length ? (
              <ol className="mt-5 grid gap-4 border-l-2 border-line pl-5">
                {[...e.notes].reverse().map((n) => (
                  <li key={n.id} className="relative">
                    <span className="absolute -left-[27px] top-1.5 size-3 rounded-full border-2 border-white bg-gold" aria-hidden />
                    <p className="text-xs text-muted">{fmtDateTime(n.at)}</p>
                    <p className="mt-1 whitespace-pre-wrap text-ink">{n.text}</p>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="mt-3 text-sm text-muted">No notes yet. Record calls, documents received or next steps here.</p>
            )}
            <form action={addNote.bind(null, e.id)} className="mt-6 grid gap-3">
              <label htmlFor="note" className="field-label">Add a note</label>
              <textarea id="note" name="note" required maxLength={2000} rows={3} className="field resize-y" placeholder="e.g. Called student, sent fee structure on WhatsApp. Follow up on Monday." />
              <button type="submit" className="btn-primary justify-self-start">Save note</button>
            </form>
          </section>
        </div>

        <aside className="grid content-start gap-6">
          <section className="card p-6" aria-labelledby="contact-h">
            <h2 id="contact-h" className="text-lg font-semibold">Contact student</h2>
            <p className="mt-3 text-xl font-semibold text-navy">{e.mobile}</p>
            {e.email && <p className="mt-1 break-all text-sm text-muted">{e.email}</p>}
            <div className="mt-5 grid gap-2">
              <a href={`tel:${e.mobile}`} className="btn-primary w-full"><Phone className="size-4" aria-hidden /> Call</a>
              <a href={`https://wa.me/${wa}?text=${waText}`} target="_blank" rel="noopener noreferrer" className="btn w-full bg-[#25D366] text-navy hover:bg-[#1fb857]">
                <MessageCircle className="size-4" aria-hidden /> WhatsApp
              </a>
              {e.email && (
                <a href={`mailto:${e.email}?subject=${encodeURIComponent("Your admission enquiry " + e.reference)}`} className="btn-outline w-full">
                  <Mail className="size-4" aria-hidden /> Email
                </a>
              )}
            </div>
          </section>

          <section className="card p-6" aria-label="Manage enquiry">
            <StatusSelect id={e.id} status={e.status} />
            <p className="mt-3 text-xs text-muted">Last updated {fmtDateTime(e.updatedAt)}</p>
            <div className="mt-6 border-t border-line pt-5">
              <DeleteButton id={e.id} name={e.name} />
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
