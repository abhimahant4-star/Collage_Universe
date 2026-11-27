import { randomUUID } from "node:crypto";
import { getCollege } from "@/data/colleges";
import { courses } from "@/data/courses";
import type { EnquiryInput } from "./enquiry";
import { getStore, type Enquiry } from "./store";

/**
 * Central place where every enquiry ends up: it is saved to the enquiry
 * store (MongoDB or local file) and appears in the admin panel at /admin.
 * To also send an email or WhatsApp alert, add it after `create()`.
 */
export async function processEnquiry(input: EnquiryInput): Promise<Enquiry> {
  const college = input.college ? getCollege(input.college) : undefined;
  const course = input.course ? courses.find((c) => c.id === input.course) : undefined;
  const now = new Date().toISOString();

  const record: Enquiry = {
    id: randomUUID(),
    reference: `ENQ-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
    receivedAt: now,
    updatedAt: now,
    status: "new",
    name: input.name.trim(),
    mobile: input.mobile,
    email: input.email.trim() || null,
    collegeSlug: college?.slug ?? null,
    collegeName: college?.name ?? null,
    courseId: course?.id ?? null,
    courseName: course?.name ?? null,
    message: input.message.trim() || null,
    source: input.source.slice(0, 200),
    notes: [],
  };

  await getStore().create(record);
  console.info("[enquiry] saved", record.reference, record.collegeName ?? "(no college)");
  return record;
}
