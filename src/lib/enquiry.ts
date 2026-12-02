import { site } from "@/data/site";

/** Shape of every admission enquiry, shared by forms and the API route. */
export type EnquiryInput = {
  name: string;
  mobile: string;
  email: string;
  college: string; // college slug, or "" for undecided
  course: string; // course id, or "" for undecided
  message: string;
  /** Page the enquiry was submitted from, e.g. "/universities/xyz" */
  source: string;
  /** Honeypot — must stay empty (bots fill it in). */
  website?: string;
};

export type EnquiryErrors = Partial<Record<keyof EnquiryInput, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const normaliseMobile = (v: string) => v.replace(/[\s()-]/g, "");

export function validateEnquiry(v: EnquiryInput): EnquiryErrors {
  const e: EnquiryErrors = {};
  const name = v.name.trim();
  if (!name) e.name = "Please enter the student's name.";
  else if (name.length < 2) e.name = "Name must be at least 2 characters.";
  else if (name.length > 80) e.name = "Name must be 80 characters or fewer.";
  else if (!/^[\p{L}\s.'-]+$/u.test(name)) e.name = "Name can only contain letters, spaces, dots and hyphens.";

  const mobile = normaliseMobile(v.mobile);
  if (!mobile) e.mobile = "Please enter a mobile number.";
  else if (!site.mobilePattern.test(mobile)) e.mobile = `Enter a valid ${site.mobileHint}.`;

  const email = v.email.trim();
  if (email && (!EMAIL.test(email) || email.length > 120)) e.email = "Enter a valid email address, e.g. name@example.com.";

  if (v.message.length > 1000) e.message = "Please keep your message under 1000 characters.";
  return e;
}

export type EnquiryResponse =
  | { ok: true; reference: string }
  | { ok: false; error: string; fieldErrors?: EnquiryErrors };
