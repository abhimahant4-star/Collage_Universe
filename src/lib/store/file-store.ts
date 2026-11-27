import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { matches, type Enquiry, type EnquiryNote, type EnquiryQuery, type EnquiryStore } from "./types";

/**
 * JSON-file store for local development or a single VPS.
 * Data lives in ENQUIRY_DATA_DIR (default: ./.data) as enquiries.json.
 * Not suitable for serverless hosting — set MONGODB_URI there instead.
 */
export class FileEnquiryStore implements EnquiryStore {
  private file = path.join(process.env.ENQUIRY_DATA_DIR || path.join(process.cwd(), ".data"), "enquiries.json");
  private queue: Promise<unknown> = Promise.resolve();

  private async read(): Promise<Enquiry[]> {
    try {
      return JSON.parse(await readFile(this.file, "utf8")) as Enquiry[];
    } catch (err) {
      if ((err as NodeJS.ErrnoException).code === "ENOENT") return [];
      throw err;
    }
  }

  /** Serialises writes and replaces the file atomically. */
  private mutate<T>(fn: (rows: Enquiry[]) => T | Promise<T>): Promise<T> {
    const run = this.queue.then(async () => {
      const rows = await this.read();
      const result = await fn(rows);
      await mkdir(path.dirname(this.file), { recursive: true });
      const tmp = `${this.file}.${process.pid}.tmp`;
      await writeFile(tmp, JSON.stringify(rows, null, 2), "utf8");
      await rename(tmp, this.file);
      return result;
    });
    this.queue = run.catch(() => undefined);
    return run;
  }

  async create(e: Enquiry) {
    await this.mutate((rows) => {
      rows.unshift(e);
    });
  }

  async all(q: EnquiryQuery = {}) {
    await this.queue;
    return (await this.read()).filter((e) => matches(e, q)).sort((a, b) => b.receivedAt.localeCompare(a.receivedAt));
  }

  async list(q: EnquiryQuery) {
    const rows = await this.all(q);
    const size = q.pageSize ?? 20;
    const page = Math.max(1, q.page ?? 1);
    return { items: rows.slice((page - 1) * size, page * size), total: rows.length };
  }

  async get(id: string) {
    await this.queue;
    return (await this.read()).find((e) => e.id === id) ?? null;
  }

  update(id: string, patch: Partial<Pick<Enquiry, "status">>) {
    return this.mutate((rows) => {
      const e = rows.find((r) => r.id === id);
      if (!e) return null;
      Object.assign(e, patch, { updatedAt: new Date().toISOString() });
      return { ...e };
    });
  }

  addNote(id: string, note: EnquiryNote) {
    return this.mutate((rows) => {
      const e = rows.find((r) => r.id === id);
      if (!e) return null;
      e.notes = [...(e.notes ?? []), note];
      e.updatedAt = note.at;
      return { ...e };
    });
  }

  remove(id: string) {
    return this.mutate((rows) => {
      const i = rows.findIndex((r) => r.id === id);
      if (i === -1) return false;
      rows.splice(i, 1);
      return true;
    });
  }
}
