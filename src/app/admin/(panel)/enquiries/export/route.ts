import { NextResponse, type NextRequest } from "next/server";
import { getAdmin } from "@/lib/auth";
import { getStore, localDay, STATUSES, STATUS_LABEL, type EnquiryStatus } from "@/lib/store";
import { fmtDateTime } from "@/lib/format";

export const dynamic = "force-dynamic";

/** Escapes a CSV cell and neutralises spreadsheet formulas (=, +, -, @). */
function cell(v: string | null | undefined) {
  let s = (v ?? "").replace(/\r?\n/g, " ");
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return `"${s.replace(/"/g, '""')}"`;
}

export async function GET(req: NextRequest) {
  if (!(await getAdmin())) return NextResponse.json({ error: "Unauthorised" }, { status: 401 });

  const sp = req.nextUrl.searchParams;
  const status = sp.get("status") ?? "";
  const rows = await getStore().all({
    q: sp.get("q") || undefined,
    status: STATUSES.includes(status as EnquiryStatus) ? (status as EnquiryStatus) : undefined,
    college: sp.get("college") || undefined,
    from: sp.get("from") || undefined,
    to: sp.get("to") || undefined,
  });

  const header = ["Reference", "Received", "Status", "Name", "Mobile", "Email", "University", "Course", "Message", "Notes", "Submitted from"];
  const lines = rows.map((e) =>
    [
      e.reference,
      fmtDateTime(e.receivedAt),
      STATUS_LABEL[e.status],
      e.name,
      e.mobile,
      e.email,
      e.collegeName,
      e.courseName,
      e.message,
      e.notes.map((n) => `[${fmtDateTime(n.at)}] ${n.text}`).join(" | "),
      e.source,
    ]
      .map(cell)
      .join(","),
  );
  const csv = "﻿" + [header.map(cell).join(","), ...lines].join("\r\n");

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="enquiries-${localDay(new Date())}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
