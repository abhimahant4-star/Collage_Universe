import { Search } from "lucide-react";
import { colleges, locations } from "@/data/colleges";
import { categories } from "@/data/categories";
import { courses } from "@/data/courses";

type Values = { q?: string; course?: string; stream?: string; location?: string };

/**
 * College search. A plain GET form to /universities, so it works without
 * JavaScript and every search has a shareable URL.
 */
export default function QuickSearch({ values = {}, variant = "panel" }: { values?: Values; variant?: "panel" | "inline" }) {
  return (
    <form action="/universities" method="get" role="search" aria-label="Search universities" className={variant === "panel" ? "card p-4 sm:p-6" : ""}>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr_auto] lg:items-end">
        <div>
          <label htmlFor="qs-q" className="field-label">University name</label>
          <input id="qs-q" name="q" list="qs-college-list" defaultValue={values.q} className="field" placeholder="Search by university or keyword" />
          <datalist id="qs-college-list">
            {colleges.map((c) => <option key={c.slug} value={c.name} />)}
          </datalist>
        </div>
        <div>
          <label htmlFor="qs-course" className="field-label">Course</label>
          <select id="qs-course" name="course" defaultValue={values.course ?? ""} className="field">
            <option value="">All courses</option>
            {categories.map((cat) => (
              <optgroup key={cat.id} label={cat.name}>
                {courses.filter((c) => c.category === cat.id).map((c) => (
                  <option key={c.id} value={c.id}>{c.short}</option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="qs-stream" className="field-label">Stream</label>
          <select id="qs-stream" name="stream" defaultValue={values.stream ?? ""} className="field">
            <option value="">All streams</option>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="qs-location" className="field-label">Location</label>
          <select id="qs-location" name="location" defaultValue={values.location ?? ""} className="field">
            <option value="">All locations</option>
            {locations.map((l) => <option key={l} value={l}>{l}</option>)}
          </select>
        </div>
        <button type="submit" className="btn-primary h-11 sm:col-span-2 lg:col-span-1">
          <Search className="size-4" aria-hidden /> Search
        </button>
      </div>
    </form>
  );
}
