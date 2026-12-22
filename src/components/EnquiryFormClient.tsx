"use client";

import { useId, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { CircleAlert, CircleCheck, Loader2, Send } from "lucide-react";
import { site } from "@/data/site";
import ThemedSelect from "./ThemedSelect";
import { validateEnquiry, type EnquiryErrors, type EnquiryInput, type EnquiryResponse } from "@/lib/enquiry";

export type FormOptions = {
  colleges: { value: string; label: string; courses: string[] }[];
  courseGroups: { label: string; courses: { value: string; label: string; hint?: string }[] }[];
};

type Props = { options: FormOptions; defaultCollege?: string; defaultCourse?: string; compact?: boolean; mini?: boolean; formId: string };

type Status = { kind: "idle" } | { kind: "submitting" } | { kind: "success"; reference: string } | { kind: "error"; message: string };

const FIELD_ORDER: (keyof EnquiryInput)[] = ["name", "mobile", "email", "college", "course", "message"];

export default function EnquiryFormClient({ options, defaultCollege = "", defaultCourse = "", compact = false, mini = false, formId }: Props) {
  const pathname = usePathname();
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const empty = (): EnquiryInput => ({ name: "", mobile: "", email: "", college: defaultCollege, course: defaultCourse, message: "", source: "", website: "" });

  const [values, setValues] = useState<EnquiryInput>(empty);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof EnquiryInput, boolean>>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  // Courses shown depend on the chosen college.
  const courseGroups = useMemo(() => {
    const college = options.colleges.find((c) => c.value === values.college);
    if (!college) return options.courseGroups;
    return options.courseGroups
      .map((g) => ({ ...g, courses: g.courses.filter((c) => college.courses.includes(c.value)) }))
      .filter((g) => g.courses.length);
  }, [options, values.college]);

  const set = (field: keyof EnquiryInput, value: string) => {
    const next = { ...values, [field]: value };
    // Reset course if it is not offered by the newly selected college.
    if (field === "college" && value) {
      const college = options.colleges.find((c) => c.value === value);
      if (college && next.course && !college.courses.includes(next.course)) next.course = "";
    }
    setValues(next);
    if (touched[field]) setErrors(validateEnquiry(next));
    if (status.kind === "error") setStatus({ kind: "idle" });
  };

  const blur = (field: keyof EnquiryInput) => {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors(validateEnquiry(values));
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status.kind === "submitting") return; // prevent duplicate submissions

    const found = validateEnquiry(values);
    setErrors(found);
    setTouched({ name: true, mobile: true, email: true, message: true });
    if (Object.keys(found).length) {
      focusFirst(found);
      return;
    }

    setStatus({ kind: "submitting" });
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, source: pathname }),
      });
      const data = (await res.json().catch(() => null)) as EnquiryResponse | null;
      if (res.ok && data?.ok) {
        setStatus({ kind: "success", reference: data.reference });
        return;
      }
      if (data && !data.ok && data.fieldErrors) {
        setErrors(data.fieldErrors);
        focusFirst(data.fieldErrors);
      }
      setStatus({ kind: "error", message: (data && !data.ok && data.error) || "Something went wrong. Please try again." });
    } catch {
      setStatus({ kind: "error", message: "Network error — please check your connection and try again." });
    }
  }

  function focusFirst(errs: EnquiryErrors) {
    const first = FIELD_ORDER.find((f) => errs[f]);
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  }

  function reset() {
    setValues(empty());
    setErrors({});
    setTouched({});
    setStatus({ kind: "idle" });
  }

  if (status.kind === "success") {
    return (
      <div role="status" aria-live="polite" className="mt-6 rounded-xl border border-success/25 bg-green-50 p-6 text-center">
        <CircleCheck className="mx-auto size-12 text-success" aria-hidden />
        <p className="mt-3 font-display text-xl font-semibold text-navy">Thank you, {values.name.trim().split(" ")[0]}!</p>
        <p className="mt-2 text-sm text-muted">
          Your enquiry has been received. An admission counsellor will contact you on <strong className="text-ink">{values.mobile}</strong> shortly.
        </p>
        <p className="mt-3 text-xs text-muted">
          Reference: <span className="font-mono font-semibold text-ink">{status.reference}</span>
        </p>
        <button type="button" onClick={reset} className="btn-outline mt-5">
          Submit another enquiry
        </button>
      </div>
    );
  }

  const f = (name: keyof EnquiryInput) => ({
    id: `${uid}-${name}`,
    name,
    "aria-invalid": errors[name] && (touched[name] || name === "college" || name === "course") ? true : undefined,
    "aria-describedby": errors[name] ? `${uid}-${name}-err` : undefined,
  });
  const err = (name: keyof EnquiryInput) =>
    errors[name] && (touched[name] || name === "college" || name === "course") ? (
      <p id={`${uid}-${name}-err`} className="mt-1.5 flex items-start gap-1.5 text-sm text-danger">
        <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden />
        {errors[name]}
      </p>
    ) : null;

  const label = mini ? "sr-only" : "field-label";
  const gap = mini ? "gap-2.5" : "gap-4";
  const submitting = status.kind === "submitting";

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-busy={submitting} className={`grid grid-cols-1 ${mini ? "mt-4" : "mt-5"} ${gap}`} data-form={formId}>
      <div>
        <label htmlFor={`${uid}-name`} className={label}>
          Student Name <span className="text-danger" aria-hidden>*</span>
        </label>
        <input {...f("name")} className="field" autoComplete="name" required value={values.name} onChange={(e) => set("name", e.target.value)} onBlur={() => blur("name")} placeholder={mini ? "Your name *" : "Full name"} />
        {err("name")}
      </div>

      <div className={compact ? `grid grid-cols-1 ${gap}` : "grid grid-cols-1 gap-4 sm:grid-cols-2"}>
        <div>
          <label htmlFor={`${uid}-mobile`} className={label}>
            Mobile Number <span className="text-danger" aria-hidden>*</span>
          </label>
          <input {...f("mobile")} className="field" type="tel" inputMode="tel" autoComplete="tel" required value={values.mobile} onChange={(e) => set("mobile", e.target.value)} onBlur={() => blur("mobile")} placeholder={mini ? "Mobile number *" : "98765 43210"} />
          {err("mobile") ?? (mini ? null : <p className="mt-1 text-xs text-muted">{site.mobileHint}</p>)}
        </div>
        <div>
          <label htmlFor={`${uid}-email`} className={label}>
            Email Address <span className="font-normal text-muted">(optional)</span>
          </label>
          <input {...f("email")} className="field" type="email" inputMode="email" autoComplete="email" value={values.email} onChange={(e) => set("email", e.target.value)} onBlur={() => blur("email")} placeholder={mini ? "Email (optional)" : "you@example.com"} />
          {err("email")}
        </div>
      </div>

      <div className={mini ? `grid grid-cols-2 ${gap}` : compact ? `grid grid-cols-1 ${gap}` : "grid grid-cols-1 gap-4 sm:grid-cols-2"}>
        <div>
          <label id={`${uid}-college-label`} htmlFor={`${uid}-college`} className={label}>
            Interested University
          </label>
          <ThemedSelect
            {...f("college")}
            labelId={`${uid}-college-label`}
            value={values.college}
            onChange={(v) => set("college", v)}
            placeholder={mini ? "University" : "Not decided yet"}
            groups={[{ options: options.colleges }]}
            wide={mini ? "left" : undefined}
          />
          {err("college")}
        </div>
        <div>
          <label id={`${uid}-course-label`} htmlFor={`${uid}-course`} className={label}>
            Interested Course
          </label>
          <ThemedSelect
            {...f("course")}
            labelId={`${uid}-course-label`}
            value={values.course}
            onChange={(v) => set("course", v)}
            placeholder={mini ? "Course" : "Not decided yet"}
            groups={courseGroups.map((g) => ({ label: g.label, options: g.courses }))}
            wide={mini ? "right" : undefined}
          />
          {err("course")}
        </div>
      </div>

      {!compact && (
        <div>
          <label htmlFor={`${uid}-message`} className="field-label">
            Additional Enquiry Details <span className="font-normal text-muted">(optional)</span>
          </label>
          <textarea {...f("message")} className="field min-h-24 resize-y" rows={3} maxLength={1000} value={values.message} onChange={(e) => set("message", e.target.value)} onBlur={() => blur("message")} placeholder="Your qualification, preferred city, questions about fees or hostel…" />
          {err("message")}
        </div>
      )}

      {/* Honeypot: hidden from people and assistive tech. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${uid}-website`}>Website</label>
        <input id={`${uid}-website`} name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={(e) => set("website", e.target.value)} />
      </div>

      <div aria-live="assertive">
        {status.kind === "error" && (
          <p role="alert" className="flex items-start gap-2 rounded-lg border border-danger/20 bg-red-50 px-3.5 py-2.5 text-sm text-danger">
            <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden />
            {status.message}
          </p>
        )}
      </div>

      <button type="submit" className="btn-gold w-full text-base" disabled={submitting}>
        {submitting ? (
          <>
            <Loader2 className="size-5 animate-spin" aria-hidden /> Submitting…
          </>
        ) : (
          <>
            <Send className="size-4" aria-hidden /> Submit Enquiry
          </>
        )}
      </button>
      <p className="text-center text-xs text-muted">
        By submitting, you agree to be contacted about admissions. See our{" "}
        <a href="/privacy-policy" className="underline underline-offset-2 hover:text-royal">
          Privacy Policy
        </a>
        .
      </p>
    </form>
  );
}
