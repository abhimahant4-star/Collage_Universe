import { NextResponse } from "next/server";
import { normaliseMobile, validateEnquiry, type EnquiryInput, type EnquiryResponse } from "@/lib/enquiry";
import { processEnquiry } from "@/lib/enquiry-service";
import { getCollege } from "@/data/colleges";
import { courses } from "@/data/courses";

export const runtime = "nodejs";

const str = (v: unknown, max = 2000) => (typeof v === "string" ? v.slice(0, max) : "");

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return json({ ok: false, error: "Invalid request." }, 400);
  }

  const input: EnquiryInput = {
    name: str(body.name, 200),
    mobile: str(body.mobile, 30),
    email: str(body.email, 200),
    college: str(body.college, 120),
    course: str(body.course, 60),
    message: str(body.message, 2000),
    source: str(body.source, 200),
    website: str(body.website, 200),
  };

  // Honeypot filled → silently accept so bots get no signal.
  if (input.website) return json({ ok: true, reference: "ENQ-RECEIVED" });

  const fieldErrors = validateEnquiry(input);
  if (input.college && !getCollege(input.college)) fieldErrors.college = "Please choose a university from the list.";
  if (input.course && !courses.some((c) => c.id === input.course)) fieldErrors.course = "Please choose a course from the list.";
  if (Object.keys(fieldErrors).length) {
    return json({ ok: false, error: "Please correct the highlighted fields.", fieldErrors }, 422);
  }

  try {
    const record = await processEnquiry({ ...input, mobile: normaliseMobile(input.mobile) });
    return json({ ok: true, reference: record.reference });
  } catch (err) {
    console.error("[enquiry] failed", err);
    return json({ ok: false, error: "We couldn't submit your enquiry right now. Please try again or call us." }, 500);
  }
}

const json = (data: EnquiryResponse, status = 200) => NextResponse.json(data, { status });
