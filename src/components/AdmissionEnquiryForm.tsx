import { colleges } from "@/data/colleges";
import { categories } from "@/data/categories";
import { courses } from "@/data/courses";
import EnquiryFormClient, { type FormOptions } from "./EnquiryFormClient";

type Props = {
  /** College slug to pre-select (used on individual college pages). */
  defaultCollege?: string;
  title?: string;
  subtitle?: string;
  /** Hide the "Additional details" box for tight layouts such as the hero. */
  compact?: boolean;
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
  id = "enquiry",
  className = "",
}: Props) {
  const options: FormOptions = {
    colleges: colleges.map((c) => ({ value: c.slug, label: c.name, courses: c.courses.map((x) => x.id) })),
    courseGroups: categories
      .map((cat) => ({
        label: cat.name,
        courses: courses.filter((c) => c.category === cat.id).map((c) => ({ value: c.id, label: c.short + " — " + c.name })),
      }))
      .filter((g) => g.courses.length),
  };

  return (
    <div id={id} className={`card scroll-mt-28 p-5 sm:p-7 ${className}`}>
      <h2 className="font-display text-2xl font-semibold">{title}</h2>
      <p className="mt-1.5 text-sm text-muted">{subtitle}</p>
      <EnquiryFormClient options={options} defaultCollege={defaultCollege} compact={compact} formId={id} />
    </div>
  );
}
