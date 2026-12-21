import { courseById, courses as courseCatalogue, type Course } from "./courses";
import type { CategoryId } from "./categories";
import { universityData } from "./universities";
import { inr } from "@/lib/format";

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  Universities listed on the site = the real partner universities in
 *  universities.ts (with fees). Do not add rankings, accreditation, affiliation or placement figures unless the
 *  institution has provided them.
 *
 *  To add a university: append an entry to `universityData` in universities.ts.
 *  Its page is generated at /universities/<slug> and it appears in menus, search
 *  and enquiry forms automatically.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type FacilityKey =
  | "library"
  | "labs"
  | "hostel"
  | "wifi"
  | "sports"
  | "transport"
  | "cafeteria"
  | "auditorium"
  | "medical"
  | "career"
  | "smart-classrooms"
  | "clinical";

type CourseRef = string | ({ id: string } & Partial<Omit<Course, "id">>);

export type CollegeInput = {
  slug: string;
  name: string;
  shortName: string;
  type: "University" | "College" | "Institute";
  /** Learning mode shown as a badge, e.g. "Online" */
  mode?: "Online" | "Campus";
  city: string;
  state: string;
  featured?: boolean;
  /** Recognition/accreditation text exactly as supplied by the institution */
  recognition?: string;
  /** Unsplash photo id or a full URL / path under /public */
  image: string;
  /** Optional photo for listing cards (defaults to the first campus photo). */
  cover?: string;
  /** Optional logo path under /public. Falls back to a monogram. */
  logo?: string;
  /** Campus photo gallery (first photo is also used as the page header). */
  campus?: CampusPhoto[];
  /** Monogram letters (defaults to initials of the name) */
  monogram?: string;
  /** Monogram colour when no logo is provided */
  brandColor: string;
  tagline: string;
  intro: string;
  overview: string[];
  history?: string;
  /** Auto-generated from programmes and fees when omitted */
  highlights?: string[];
  /** Small label shown beside the logo, e.g. "Online" when the wordmark lacks it. */
  logoTag?: string;
  /** Single campus photo for the university page header (defaults to the first campus photo). */
  hero?: string;
  /** Show the header photo on the right half only (for photos too small to fill the full width sharply). */
  heroSide?: boolean;
  /** University-specific cards for the "Why consider" section (four recommended). */
  whyCards?: { title: string; text: string }[];
  /** Override the lowest per-semester fee shown as "Fees from". */
  feesFrom?: number;
  infrastructure?: string;
  facilities?: FacilityKey[];
  courses: CourseRef[];
  /** One-time / administrative charges, e.g. registration and exam fees */
  adminCharges?: { label: string; value: string }[];
  feeNotes?: string[];
  admission?: Partial<AdmissionInfo>;
  faqs?: Faq[];
};

export type AdmissionInfo = {
  process: { title: string; text: string }[];
  eligibility: string[];
  important: string[];
  documents: string[];
};

export type Faq = { q: string; a: string };

/** A campus photo; `credit` is required for Creative Commons images. */
export type CampusPhoto = { src: string; alt: string; credit?: string; creditUrl?: string };

export type College = Omit<CollegeInput, "courses" | "admission" | "image" | "highlights" | "facilities" | "campus"> & {
  campus: CampusPhoto[];
  location: string;
  image: string;
  courses: Course[];
  categories: CategoryId[];
  admission: AdmissionInfo;
  faqs: Faq[];
  highlights: string[];
  facilities: FacilityKey[];
  /** Fictional placeholder profile */
  sample: boolean;
  hasFees: boolean;
  hasEbd: boolean;
  /** Lowest semester fee across programmes (INR) */
  minSemesterFee?: number;
};

/** Photo id → URL. "px:<id>" = Pexels, plain id = Unsplash, "/…" or "http…" = as is. */
const unsplash = (id: string, width = 1600) =>
  id.startsWith("/") || id.startsWith("http")
    ? id
    : id.startsWith("px:")
      ? `https://images.pexels.com/photos/${id.slice(3)}/pexels-photo-${id.slice(3)}.jpeg?auto=compress&cs=tinysrgb&w=${width}`
      : `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=75`;

const defaultAdmission: AdmissionInfo = {
  process: [
    { title: "Submit an enquiry", text: "Share your details and the programme you are interested in using the enquiry form." },
    { title: "Counselling call", text: "An admission counsellor contacts you to explain eligibility, fees and the application timeline." },
    { title: "Apply & submit documents", text: "Complete the institution's application form and submit the required documents." },
    { title: "Selection & confirmation", text: "Selection is made as per institution norms. Pay the admission fee to confirm your seat." },
  ],
  eligibility: [
    "Eligibility varies by programme — see the Courses & Programmes section for each course.",
    "Minimum qualifying marks and any entrance test requirements are set by the institution.",
    "Reserved-category relaxations apply as per applicable regulations.",
  ],
  important: [
    "Admission schedules, seat availability and fees are subject to change each academic year.",
    "Some programmes may require an entrance test, personal interview or counselling round.",
    "Always verify final details directly with the institution before paying any fee.",
  ],
  documents: [
    "Class 10 and Class 12 mark sheets and passing certificates",
    "Graduation mark sheets and degree (for postgraduate programmes)",
    "Transfer certificate and migration certificate",
    "Government-issued photo ID (e.g. Aadhaar card)",
    "Recent passport-size photographs",
    "Category / domicile certificate (if applicable)",
    "Entrance test scorecard (if applicable)",
  ],
};

const defaultFaqs = (c: CollegeInput, hasFees: boolean, hasEbd: boolean): Faq[] => [
  {
    q: `What courses are offered at ${c.shortName}?`,
    a: `${c.shortName} offers the undergraduate, postgraduate and diploma programmes listed in the Courses & Programmes section above. Submit an enquiry to get the latest course list and seat availability.`,
  },
  {
    q: `What is the eligibility for admission to ${c.shortName}?`,
    a: "Eligibility depends on the programme. Each course card lists the general eligibility criteria; our counsellors can confirm the exact requirements for your qualification.",
  },
  {
    q: "What is the fee structure?",
    a: hasFees
      ? `The complete programme-wise fee structure is listed in the Fee Structure section above. You can pay per semester, annually or as a one-time lump sum.${hasEbd ? " Early Bird Discount (EBD) fees are shown separately." : ""} Administrative charges such as registration and examination fees are listed below the fee table.`
      : "Fees vary by programme and may change each year. Submit an enquiry and a counsellor will share the current fee details.",
  },
  ...(c.mode === "Online"
    ? [
        {
          q: "Are these programmes online?",
          a: `Yes — ${c.shortName} programmes listed here are offered in online mode. Our counsellors can explain the learning and examination process during your counselling call.`,
        },
      ]
    : [
        {
          q: "Is there an entrance exam?",
          a: "Some programmes admit students on the basis of qualifying-exam marks while others may require an entrance test or interview. Our team will tell you what applies to your chosen course.",
        },
      ]),
  ...(c.facilities?.includes("hostel")
    ? [{ q: "Is hostel accommodation available?", a: "Yes, hostel facilities are listed for this campus. Availability and charges are confirmed during the counselling call." }]
    : []),
  {
    q: "Is there any charge for your admission guidance?",
    a: "No. Our admission counselling is free. You only pay the programme fees set by the university, and we explain the full fee details before you apply.",
  },
];


/** "2 years (4 semesters)" derived from the lump-sum ÷ semester fee. */
function durationFromFees(c: Course): string {
  const f = c.fees;
  if (!f?.semester || !f.total) return c.duration;
  const sems = Math.round(f.total / f.semester);
  if (sems < 1 || Math.abs(sems * f.semester - f.total) > sems * 2) return c.duration;
  const years = sems / 2;
  return `${years} ${years === 1 ? "year" : "years"} (${sems} semesters)`;
}

function build(input: CollegeInput, sample: boolean): College {
  const courses = input.courses.map((ref) => {
    const c = typeof ref === "string" ? courseById(ref) : { ...courseById(ref.id), ...ref };
    return { ...c, duration: durationFromFees(c) };
  });
  const semFees = courses.map((c) => c.fees?.semester).filter((n): n is number => !!n);
  const hasFees = semFees.length > 0;
  const hasEbd = courses.some((c) => c.fees?.ebd);
  const minSemesterFee = hasFees ? (input.feesFrom ?? Math.min(...semFees)) : undefined;
  const ugCount = courses.filter((c) => c.level !== "Postgraduate").length;
  const pgCount = courses.length - ugCount;

  const highlights = input.highlights ?? [
    ...(input.recognition ? [`${input.recognition} (as stated by the university)`] : []),
    `${ugCount} UG & diploma and ${pgCount} postgraduate programmes`,
    ...(hasFees ? [`Fees from ${inr(minSemesterFee!)} per semester`, "Pay per semester, annually or as a lump sum"] : ["Fee structure shared on request"]),
    ...(hasEbd ? ["Early Bird Discount (EBD) on fees"] : []),
    ...(input.mode === "Online" ? ["Study online — learn from anywhere"] : []),
    "Free admission guidance from our counsellors",
  ];

  return {
    ...input,
    image: unsplash(input.cover ?? input.campus?.[0]?.src ?? input.image),
    campus: input.campus?.length ? input.campus : [{ src: unsplash(input.image), alt: `${input.name} campus` }],
    location: `${input.city}, ${input.state}`,
    courses,
    categories: Array.from(new Set(courses.map((c) => c.category))),
    admission: { ...defaultAdmission, ...input.admission },
    faqs: input.faqs?.length
      ? [...input.faqs, ...defaultFaqs(input, hasFees, hasEbd).slice(-1)]
      : defaultFaqs(input, hasFees, hasEbd),
    highlights,
    facilities: input.facilities ?? [],
    sample,
    hasFees,
    hasEbd,
    minSemesterFee,
  };
}

/** Display order of partner universities everywhere on the site. */
export const PARTNER_ORDER = ["cu-online", "dbu-online", "lpu-online", "guru-kashi-university"];
const partnerRank = (slug: string) => {
  const i = PARTNER_ORDER.indexOf(slug);
  return i === -1 ? PARTNER_ORDER.length : i;
};

export const colleges: College[] = [
  ...[...universityData].sort((a, b) => partnerRank(a.slug) - partnerRank(b.slug)).map((c) => build(c, false)),
];

export const getCollege = (slug: string) => colleges.find((c) => c.slug === slug);

export const featuredColleges = colleges.filter((c) => c.featured).slice(0, 6);

/** Catalogue courses that at least one listed university offers (for filters and forms). */
const offeredIds = new Set(colleges.flatMap((c) => c.courses.map((x) => x.id)));
export const offeredCourses = courseCatalogue.filter((c) => offeredIds.has(c.id));
/** Streams that at least one listed university offers. */
export const offeredCategoryIds = new Set(colleges.flatMap((c) => c.categories));

export const locations = Array.from(new Set(colleges.map((c) => c.city))).sort();

export function relatedColleges(college: College, count = 3): College[] {
  const others = colleges.filter((c) => c.slug !== college.slug);
  const score = (c: College) => c.categories.filter((cat) => college.categories.includes(cat)).length;
  return [...others].sort((a, b) => score(b) - score(a)).slice(0, count);
}

export const imageUrl = unsplash;
