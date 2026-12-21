import { colleges, offeredCourses } from "@/data/colleges";
import { categories } from "@/data/categories";
import EnquiryFormClient, { type FormOptions } from "./EnquiryFormClient";

type Props = {
  /** College slug to pre-select (used on individual college pages). */
  defaultCollege?: string;
  title?: string;
  subtitle?: string;
  /** Hide the "Additional details" box for tight layouts such as the hero. */
  compact?: boolean;
  /** Smallest version (labels as placeholders, one column) for the homepage slider. */
  mini?: boolean;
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
  title = "Admission Enquiry",
  subtitle = "Share your details and an admission counsellor will call you back.",
  compact = false,
  mini = false,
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
      <h2 className={`font-display font-semibold ${mini ? "text-center text-xl leading-snug" : "text-2xl"}`}>{title}</h2>
      {subtitle && <p className={`mt-1.5 text-sm text-muted ${mini ? "text-center" : ""}`}>{subtitle}</p>}
      <EnquiryFormClient options={options} defaultCollege={defaultCollege} compact={compact || mini} mini={mini} formId={id} />
    </div>
  );
}
