export const STATUSES = ["new", "contacted", "follow-up", "admitted", "not-interested"] as const;
export type EnquiryStatus = (typeof STATUSES)[number];

export const STATUS_LABEL: Record<EnquiryStatus, string> = {
  new: "New",
  contacted: "Contacted",
  "follow-up": "Follow-up",
  admitted: "Admitted",
  "not-interested": "Not interested",
};

export type EnquiryNote = { id: string; text: string; at: string };

export type Enquiry = {
  id: string;
  reference: string;
  receivedAt: string;
  updatedAt: string;
  status: EnquiryStatus;
  name: string;
  mobile: string;
  email: string | null;
  collegeSlug: string | null;
  collegeName: string | null;
  courseId: string | null;
  courseName: string | null;
  message: string | null;
  source: string;
  notes: EnquiryNote[];
};

export type EnquiryQuery = {
  q?: string;
  status?: EnquiryStatus;
  college?: string;
  from?: string; // YYYY-MM-DD
  to?: string; // YYYY-MM-DD
  page?: number;
  pageSize?: number;
};

export type EnquiryStats = {
  total: number;
  today: number;
  last7Days: number;
  byStatus: Record<EnquiryStatus, number>;
  byCollege: { name: string; count: number }[];
};

export interface EnquiryStore {
  create(e: Enquiry): Promise<void>;
  list(q: EnquiryQuery): Promise<{ items: Enquiry[]; total: number }>;
  get(id: string): Promise<Enquiry | null>;
  update(id: string, patch: Partial<Pick<Enquiry, "status">>): Promise<Enquiry | null>;
  addNote(id: string, note: EnquiryNote): Promise<Enquiry | null>;
  remove(id: string): Promise<boolean>;
  /** All enquiries, newest first (used for stats and export). */
  all(q?: EnquiryQuery): Promise<Enquiry[]>;
}

const DAY = /^\d{4}-\d{2}-\d{2}$/;

/** Converts YYYY-MM-DD (India time) filter days into UTC ISO bounds. */
export function dayBounds(q: EnquiryQuery): { from?: string; to?: string } {
  return {
    from: q.from && DAY.test(q.from) ? new Date(`${q.from}T00:00:00+05:30`).toISOString() : undefined,
    to: q.to && DAY.test(q.to) ? new Date(`${q.to}T23:59:59.999+05:30`).toISOString() : undefined,
  };
}

/** Shared in-memory filter so both stores behave identically. */
export function matches(e: Enquiry, q: EnquiryQuery): boolean {
  if (q.status && e.status !== q.status) return false;
  if (q.college === "none" ? e.collegeSlug : q.college && e.collegeSlug !== q.college) return false;
  const { from, to } = dayBounds(q);
  if (from && e.receivedAt < from) return false;
  if (to && e.receivedAt > to) return false;
  if (q.q) {
    const needle = q.q.toLowerCase().trim();
    const digits = needle.replace(/\D/g, "");
    const hay = [e.name, e.email, e.reference, e.collegeName, e.courseName].join(" ").toLowerCase();
    if (!hay.includes(needle) && !(digits.length >= 3 && e.mobile.includes(digits))) return false;
  }
  return true;
}
