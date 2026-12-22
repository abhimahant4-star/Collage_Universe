import { colleges, offeredCourses } from "@/data/colleges";
import { categories } from "@/data/categories";
import { FilePenLine } from "lucide-react";
import EnquiryFormClient, { type FormOptions } from "./EnquiryFormClient";

type Props = {
  /** College slug to pre-select (used on individual college pages). */
  defaultCollege?: string;
  /** Course id to pre-select (used on course pages). */
  defaultCourse?: string;
  title?: string;
  subtitle?: string;
  /** Hide the "Additional details" box for tight layouts such as the hero. */
  compact?: boolean;
  /** Smallest version (labels as placeholders, one column) for the homepage slider. */
  mini?: boolean;
  /** Gold band with an icon behind the title, for the university pages. */
  band?: boolean;
  /** Anchor id so "Apply Now" / "Enquire Now" links can scroll to the form. */
  id?: string;
  className?: string;
};

/**
 * Reusable admission enquiry form. Server component: it prepares the
 * lightweight college/course option lists and renders the interactive form.
 */
export default function AdmissionEnquiryForm({
  defaultCollege,
  defaultCourse,
  title = "Admission Enquiry",
  subtitle = "Share your details and an admission counsellor will call you back.",
  compact = false,
  mini = false,
  band = false,
  id = "enquiry",
  className = "",
}: Props) {
  const options: FormOptions = {
    colleges: colleges.map((c) => ({ value: c.slug, label: c.name, courses: c.courses.map((x) => x.id) })),
    courseGroups: categories
      .map((cat) => ({
        label: cat.name,
        courses: offeredCourses.filter((c) => c.category === cat.id).map((c) => ({ value: c.id, label: c.short, hint: c.name === c.short ? undefined : c.name })),
      }))
      .filter((g) => g.courses.length),
  };

  return (
    <div id={id} className={`card scroll-mt-28 ${mini ? "p-5" : "p-5 sm:p-7"} ${className}`}>
      {band ? (
        <div className="-mx-5 -mt-5 mb-1 flex items-center gap-4 rounded-t-[inherit] bg-linear-to-r from-gold to-[#ffd877] px-5 py-4 text-navy sm:-mx-7 sm:-mt-7 sm:px-7">
          <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-navy text-gold shadow-md"><FilePenLine className="size-6" aria-hidden /></span>
          <div>
            <h2 className="font-display text-xl font-bold leading-tight sm:text-2xl">{title}</h2>
            {subtitle && <p className="mt-0.5 text-sm font-medium text-navy/85">{subtitle}</p>}
          </div>
        </div>
      ) : (
        <>
          <h2 className={`font-display font-semibold ${mini ? "text-center text-xl leading-snug" : "text-2xl"}`}>{title}</h2>
          {subtitle && <p className={`mt-1.5 text-sm text-muted ${mini ? "text-center" : ""}`}>{subtitle}</p>}
        </>
      )}
      <EnquiryFormClient options={options} defaultCollege={defaultCollege} defaultCourse={defaultCourse} compact={compact || mini} mini={mini} formId={id} />
    </div>
  );
}
