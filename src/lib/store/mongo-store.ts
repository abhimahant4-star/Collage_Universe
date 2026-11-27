import mongoose, { Schema, type Model } from "mongoose";
import { STATUSES, dayBounds, type Enquiry, type EnquiryNote, type EnquiryQuery, type EnquiryStore } from "./types";

/** MongoDB store — used automatically when MONGODB_URI is set. */

const NoteSchema = new Schema<EnquiryNote>({ id: String, text: String, at: String }, { _id: false });

const EnquirySchema = new Schema<Enquiry>(
  {
    id: { type: String, required: true, unique: true },
    reference: { type: String, required: true, index: true },
    receivedAt: { type: String, required: true, index: true },
    updatedAt: String,
    status: { type: String, enum: STATUSES, default: "new", index: true },
    name: { type: String, required: true },
    mobile: { type: String, required: true },
    email: { type: String, default: null },
    collegeSlug: { type: String, default: null, index: true },
    collegeName: { type: String, default: null },
    courseId: { type: String, default: null },
    courseName: { type: String, default: null },
    message: { type: String, default: null },
    source: String,
    notes: { type: [NoteSchema], default: [] },
  },
  { versionKey: false },
);

const g = globalThis as unknown as { __enqConn?: Promise<typeof mongoose> };

async function model(): Promise<Model<Enquiry>> {
  g.__enqConn ??= mongoose.connect(process.env.MONGODB_URI!, {
    dbName: process.env.MONGODB_DB || "admission_portal",
    serverSelectionTimeoutMS: 8000,
  });
  g.__enqConn.catch(() => (g.__enqConn = undefined)); // retry on next request after a failed connect
  await g.__enqConn;
  return (mongoose.models.Enquiry as Model<Enquiry>) ?? mongoose.model<Enquiry>("Enquiry", EnquirySchema, "enquiries");
}

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function filter(q: EnquiryQuery) {
  const f: Record<string, unknown> = {};
  if (q.status) f.status = q.status;
  if (q.college === "none") f.collegeSlug = null;
  else if (q.college) f.collegeSlug = q.college;
  const { from, to } = dayBounds(q);
  if (from || to) {
    // ISO timestamps compare correctly as strings
    f.receivedAt = { ...(from ? { $gte: from } : {}), ...(to ? { $lte: to } : {}) };
  }
  if (q.q?.trim()) {
    const rx = new RegExp(escape(q.q.trim()), "i");
    const digits = q.q.replace(/\D/g, "");
    f.$or = [
      { name: rx },
      { email: rx },
      { reference: rx },
      { collegeName: rx },
      { courseName: rx },
      ...(digits.length >= 3 ? [{ mobile: new RegExp(escape(digits)) }] : []),
    ];
  }
  return f;
}

const clean = (doc: unknown) => {
  const { _id, ...rest } = doc as Enquiry & { _id?: unknown };
  void _id;
  return rest as Enquiry;
};

export class MongoEnquiryStore implements EnquiryStore {
  async create(e: Enquiry) {
    await (await model()).create(e);
  }

  async all(q: EnquiryQuery = {}) {
    const rows = await (await model()).find(filter(q)).sort({ receivedAt: -1 }).lean();
    return rows.map(clean);
  }

  async list(q: EnquiryQuery) {
    const M = await model();
    const size = q.pageSize ?? 20;
    const page = Math.max(1, q.page ?? 1);
    const f = filter(q);
    const [items, total] = await Promise.all([
      M.find(f).sort({ receivedAt: -1 }).skip((page - 1) * size).limit(size).lean(),
      M.countDocuments(f),
    ]);
    return { items: items.map(clean), total };
  }

  async get(id: string) {
    const doc = await (await model()).findOne({ id }).lean();
    return doc ? clean(doc) : null;
  }

  async update(id: string, patch: Partial<Pick<Enquiry, "status">>) {
    const doc = await (await model())
      .findOneAndUpdate({ id }, { $set: { ...patch, updatedAt: new Date().toISOString() } }, { new: true })
      .lean();
    return doc ? clean(doc) : null;
  }

  async addNote(id: string, note: EnquiryNote) {
    const doc = await (await model())
      .findOneAndUpdate({ id }, { $push: { notes: note }, $set: { updatedAt: note.at } }, { new: true })
      .lean();
    return doc ? clean(doc) : null;
  }

  async remove(id: string) {
    const res = await (await model()).deleteOne({ id });
    return res.deletedCount === 1;
  }
}
