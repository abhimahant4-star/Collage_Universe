import { courseById, type Course } from "./courses";
import type { CategoryId } from "./categories";
import { universityData } from "./universities";
import { inr } from "@/lib/format";

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  Colleges = real partner universities (universities.ts, with fees)
 *           + fictional SAMPLE colleges below (marked `sample` automatically).
 *
 *  Replace sample entries with verified institutions when available. Do not
 *  add rankings, accreditation, affiliation or placement figures unless the
 *  institution has provided them.
 *
 *  To add a college: append an entry to `universityData` in universities.ts.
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

/** Stock campus photos for fictional sample colleges (Unsplash licence). */
const STOCK_CAMPUS = [
  ["1562774053-701939374585", "Academic building"],
  ["1790339611806-1f50a1c443a6", "Main campus building"],
  ["1607237138185-eedd9c632b0b", "Campus block"],
  ["1498243691581-b145c3f54a5a", "Campus grounds"],
  ["1564981797816-1043664bf78d", "University building"],
  ["1592280771190-3e2e4d571952", "Campus walkway"],
  ["1606761568499-6d2451b23c66", "Campus quadrangle"],
  ["1519452635265-7b1fbfd1e4e0", "Campus building"],
  ["1546410531-bb4caa6b424d", "Students on campus"],
  ["1427504494785-3a9ca7044f45", "Lecture hall"],
  ["1521587760476-6c12a4b040da", "Library"],
  ["1635246550194-11af93a2763f", "Classroom"],
] as const;

function sampleCampus(c: { image: string; name: string; slug: string }): CampusPhoto[] {
  const seed = [...c.slug].reduce((a, ch) => a + ch.charCodeAt(0), 0);
  const picks = [0, 3, 7].map((o) => STOCK_CAMPUS[(seed + o) % STOCK_CAMPUS.length]);
  return [
    { src: unsplash(c.image), alt: `${c.name} campus` },
    ...picks.filter(([id]) => id !== c.image).slice(0, 3).map(([id, label]) => ({ src: unsplash(id), alt: `${label} — ${c.name}` })),
  ];
}

const unsplash = (id: string) =>
  id.startsWith("/") || id.startsWith("http")
    ? id
    : `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1600&q=75`;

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
    a: "Placeholder answer — update this to reflect your service terms (for example, whether counselling is free of charge).",
  },
];

const sampleData: CollegeInput[] = [
  {
    slug: "northbridge-institute-of-technology",
    name: "Northbridge Institute of Technology",
    shortName: "Northbridge Tech",
    type: "Institute",
    city: "Pune",
    state: "Maharashtra",
    featured: true,
    image: "1562774053-701939374585",
    brandColor: "#1D4ED8",
    tagline: "Engineering and technology education with a hands-on approach.",
    intro:
      "A technology-focused institute offering engineering, computer applications and management programmes with an emphasis on practical, project-based learning.",
    overview: [
      "Northbridge Institute of Technology is a placeholder profile for an engineering-focused institution. Use this space to describe the institute's academic focus, teaching approach and what makes it a good fit for students.",
      "Programmes combine classroom instruction with laboratory work, industry-oriented projects and skill-development workshops.",
    ],
    history:
      "Add a short history here — when the institution was founded, by whom, and how it has grown. Keep it factual and based on information provided by the institution.",
    highlights: [
      "Project-based engineering curriculum",
      "Dedicated computing and electronics laboratories",
      "Industry talks and technical workshops",
      "Student technical clubs and innovation cell",
    ],
    infrastructure:
      "Describe the campus — academic blocks, laboratories, workshops, library and student spaces. Replace this placeholder with details provided by the institution.",
    facilities: ["labs", "library", "hostel", "wifi", "sports", "cafeteria", "transport", "career"],
    courses: ["btech-cse", "btech-ece", "btech-me", "btech-civil", "mtech-cse", "bca", "mba"],
  },

  {
    slug: "riverstone-school-of-management",
    name: "Riverstone School of Management",
    shortName: "Riverstone SOM",
    type: "University",
    city: "Hyderabad",
    state: "Telangana",
    featured: true,
    image: "1607237138185-eedd9c632b0b",
    brandColor: "#065F46",
    tagline: "Business and management education built around real-world cases.",
    intro:
      "A business school offering undergraduate and postgraduate management and commerce programmes with case-based teaching.",
    overview: [
      "Riverstone School of Management is a placeholder profile for a management university. Describe its teaching methodology, industry engagement and student experience here.",
      "Programmes focus on business fundamentals, communication and analytical skills through case studies, presentations and live projects.",
    ],
    history: "Add a short, verified history of the institution here.",
    highlights: [
      "Case-study based pedagogy",
      "Guest sessions with business professionals",
      "Entrepreneurship and management clubs",
      "Soft-skills and interview preparation",
    ],
    infrastructure:
      "Describe classrooms, seminar halls, library, computer centre and student spaces as provided by the institution.",
    facilities: ["smart-classrooms", "library", "wifi", "auditorium", "cafeteria", "career", "transport"],
    courses: ["bba", "mba", "pgdm", "bcom", "bcom-hons"],
  },
  {
    slug: "lakeview-institute-of-health-sciences",
    name: "Lakeview Institute of Health Sciences",
    shortName: "Lakeview Health Sciences",
    type: "Institute",
    city: "Chennai",
    state: "Tamil Nadu",
    featured: true,
    image: "1576091160550-2173dba999ef",
    brandColor: "#0E7490",
    tagline: "Preparing caring, skilled healthcare professionals.",
    intro:
      "A health sciences institute offering pharmacy, nursing, physiotherapy and allied health programmes with practical clinical exposure.",
    overview: [
      "Lakeview Institute of Health Sciences is a placeholder profile for a healthcare-focused institute. Describe its departments, clinical training approach and student support here.",
      "Students learn through classroom teaching, laboratory practicals and supervised clinical training.",
    ],
    history: "Add a short, verified history of the institution here.",
    highlights: [
      "Practical, skills-based healthcare training",
      "Laboratory and clinical practice sessions",
      "Health awareness and community outreach activities",
      "Mentoring and academic support",
    ],
    infrastructure:
      "Describe laboratories, skill labs, clinical training arrangements, library and hostel facilities as supplied by the institution.",
    facilities: ["labs", "clinical", "library", "hostel", "wifi", "cafeteria", "medical", "transport"],
    courses: ["bpharm", "mpharm", "dpharm", "bsc-nursing", "bpt", "bmlt"],
  },
  {
    slug: "greenvale-university-of-arts-and-science",
    name: "Greenvale University of Arts & Science",
    shortName: "Greenvale University",
    type: "University",
    city: "Kochi",
    state: "Kerala",
    featured: true,
    image: "1498243691581-b145c3f54a5a",
    brandColor: "#15803D",
    tagline: "Broad-based learning in the arts, sciences and commerce.",
    intro:
      "An arts and science university offering undergraduate and postgraduate programmes in the humanities, sciences and commerce.",
    overview: [
      "Greenvale University of Arts & Science is a placeholder profile. Describe its academic departments, learning environment and extracurricular life here.",
      "The university offers a balanced mix of theory, laboratory work and co-curricular activities.",
    ],
    history: "Add a short, verified history of the institution here.",
    highlights: [
      "Wide choice of arts, science and commerce programmes",
      "Science laboratories and language lab",
      "Literary, cultural and nature clubs",
      "Personal mentoring for students",
    ],
    infrastructure: "Describe the campus, laboratories, library and student amenities as provided by the institution.",
    facilities: ["library", "labs", "wifi", "sports", "cafeteria", "auditorium"],
    courses: ["ba-english", "ba-psychology", "ma-english", "bsc-pcm", "bsc-maths", "msc-chemistry", "bcom", "mcom"],
  },
  {
    slug: "highpoint-engineering-university",
    name: "Highpoint Engineering University",
    shortName: "Highpoint Engineering",
    type: "University",
    city: "Jaipur",
    state: "Rajasthan",
    featured: true,
    image: "1564981797816-1043664bf78d",
    brandColor: "#B45309",
    tagline: "Core engineering skills for tomorrow's builders and innovators.",
    intro:
      "An engineering university offering B.Tech and diploma programmes in core and computing branches, with well-equipped workshops and labs.",
    overview: [
      "Highpoint Engineering University is a placeholder profile. Describe the university's departments, laboratories and approach to engineering education here.",
      "Students gain practical exposure through workshops, mini-projects and technical festivals.",
    ],
    history: "Add a short, verified history of the institution here.",
    highlights: [
      "Workshops and practical labs for core branches",
      "Diploma-to-degree progression options",
      "Technical fests and coding competitions",
      "Training and career guidance cell",
    ],
    infrastructure: "Describe workshops, labs, classrooms, library and hostel facilities as supplied by the institution.",
    facilities: ["labs", "library", "hostel", "wifi", "sports", "transport", "career"],
    courses: ["btech-cse", "btech-me", "btech-civil", "btech-ece", "diploma-engg"],
  },
  {
    slug: "heritage-valley-university-of-education",
    name: "Heritage Valley University of Education",
    shortName: "Heritage Valley University",
    type: "University",
    city: "Lucknow",
    state: "Uttar Pradesh",
    image: "1580582932707-520aed937b7b",
    brandColor: "#9D174D",
    tagline: "Shaping thoughtful, well-trained teachers.",
    intro:
      "A teacher-education university offering B.Ed, M.Ed and D.El.Ed programmes along with selected arts programmes.",
    overview: [
      "Heritage Valley University of Education is a placeholder profile for a teacher-training university. Describe its teaching-practice arrangements and academic approach here.",
      "Programmes combine educational theory with classroom observation and supervised teaching practice.",
    ],
    history: "Add a short, verified history of the institution here.",
    highlights: [
      "Supervised school teaching practice",
      "Psychology and educational technology labs",
      "Workshops on modern teaching methods",
      "Supportive faculty mentoring",
    ],
    infrastructure: "Describe the campus, teaching-practice resources, library and labs as provided by the institution.",
    facilities: ["library", "labs", "smart-classrooms", "wifi", "auditorium", "cafeteria"],
    courses: ["bed", "med", "deled", "ba-english"],
  },



  {
    slug: "pinecrest-institute-of-pharmacy",
    name: "Pinecrest Institute of Pharmacy & Paramedical Sciences",
    shortName: "Pinecrest Institute",
    type: "Institute",
    city: "Chandigarh",
    state: "Chandigarh",
    image: "1532094349884-543bc11b234d",
    brandColor: "#0F766E",
    tagline: "Pharmacy and paramedical careers start here.",
    intro:
      "An institute offering pharmacy and paramedical programmes with laboratory-intensive training and practical exposure.",
    overview: [
      "Pinecrest Institute of Pharmacy & Paramedical Sciences is a placeholder profile. Describe its departments, laboratories and practical training arrangements here.",
      "Programmes combine pharmaceutical sciences with practical training in laboratories.",
    ],
    history: "Add a short, verified history of the institution here.",
    highlights: [
      "Pharmaceutics and pharmacology laboratories",
      "Practical laboratory and clinical exposure",
      "Health-awareness and outreach activities",
      "Academic mentoring and support",
    ],
    infrastructure: "Describe laboratories, library, hostel and campus amenities as provided by the institution.",
    facilities: ["labs", "clinical", "library", "hostel", "wifi", "cafeteria"],
    courses: ["bpharm", "dpharm", "mpharm", "bmlt", "bpt"],
  },
  {
    slug: "westbrook-university-of-science-and-humanities",
    name: "Westbrook University of Science & Humanities",
    shortName: "Westbrook University",
    type: "University",
    city: "Kolkata",
    state: "West Bengal",
    image: "1546410531-bb4caa6b424d",
    brandColor: "#6D28D9",
    tagline: "Curiosity-driven learning in the sciences and humanities.",
    intro:
      "A university offering science, humanities and media programmes, encouraging research aptitude and critical thinking.",
    overview: [
      "Westbrook University of Science & Humanities is a placeholder profile. Describe its departments, research activities and student life here.",
      "Students engage in laboratory work, seminars, field visits and departmental projects.",
    ],
    history: "Add a short, verified history of the institution here.",
    highlights: [
      "Science laboratories and research projects",
      "Seminars, debates and literary events",
      "Media lab for journalism students",
      "Student mentoring programme",
    ],
    infrastructure: "Describe the campus, labs, library and student amenities as supplied by the institution.",
    facilities: ["labs", "library", "wifi", "auditorium", "sports", "cafeteria"],
    courses: ["bsc-pcm", "bsc-biotech", "msc-chemistry", "ba-english", "ba-psychology", "bjmc"],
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
  const minSemesterFee = hasFees ? Math.min(...semFees) : undefined;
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
    campus: input.campus?.length ? input.campus : sampleCampus(input),
    location: `${input.city}, ${input.state}`,
    courses,
    categories: Array.from(new Set(courses.map((c) => c.category))),
    admission: { ...defaultAdmission, ...input.admission },
    faqs: [...(input.faqs ?? []), ...defaultFaqs(input, hasFees, hasEbd)],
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
  ...sampleData.map((c) => build(c, true)),
];

export const getCollege = (slug: string) => colleges.find((c) => c.slug === slug);

export const featuredColleges = colleges.filter((c) => c.featured).slice(0, 6);

export const locations = Array.from(new Set(colleges.map((c) => c.city))).sort();

export function relatedColleges(college: College, count = 3): College[] {
  const others = colleges.filter((c) => c.slug !== college.slug);
  const score = (c: College) => c.categories.filter((cat) => college.categories.includes(cat)).length;
  return [...others].sort((a, b) => score(b) - score(a)).slice(0, count);
}

export const imageUrl = unsplash;
