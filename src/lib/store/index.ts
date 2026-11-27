import { FileEnquiryStore } from "./file-store";
import { MongoEnquiryStore } from "./mongo-store";
import { STATUSES, type EnquiryStats, type EnquiryStore } from "./types";

export * from "./types";

const g = globalThis as unknown as { __enquiryStore?: EnquiryStore };

/** MongoDB when MONGODB_URI is set, otherwise a local JSON file. */
export function getStore(): EnquiryStore {
  g.__enquiryStore ??= process.env.MONGODB_URI ? new MongoEnquiryStore() : new FileEnquiryStore();
  return g.__enquiryStore;
}

export const storageMode = () => (process.env.MONGODB_URI ? "MongoDB" : "Local file");

export async function getStats(): Promise<EnquiryStats> {
  const rows = await getStore().all();
  const now = new Date();
  const today = localDay(now);
  const weekAgo = new Date(now.getTime() - 7 * 864e5).toISOString();
  const byStatus = Object.fromEntries(STATUSES.map((s) => [s, 0])) as EnquiryStats["byStatus"];
  const colleges = new Map<string, number>();
  for (const e of rows) {
    byStatus[e.status] = (byStatus[e.status] ?? 0) + 1;
    const key = e.collegeName ?? "Not decided";
    colleges.set(key, (colleges.get(key) ?? 0) + 1);
  }
  return {
    total: rows.length,
    today: rows.filter((e) => localDay(new Date(e.receivedAt)) === today).length,
    last7Days: rows.filter((e) => e.receivedAt >= weekAgo).length,
    byStatus,
    byCollege: [...colleges.entries()].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count),
  };
}

/** Calendar day in India time (IST), YYYY-MM-DD. */
export function localDay(d: Date) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(d);
}
