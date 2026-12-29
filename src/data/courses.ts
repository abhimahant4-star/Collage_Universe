import type { CategoryId } from "./categories";

/**
 * Master course catalogue. Colleges reference courses by `id` and can
 * override any field (duration, specialisations, notes) in colleges.ts.
 * Eligibility text is generic placeholder guidance — always confirm with
 * the institution before publishing.
 */
export type ProgrammeLevel = "Undergraduate" | "Postgraduate" | "Diploma";

/** Fee amounts in INR. `ebd` = fee with Early Bird Discount, where offered. */
export type FeeSet = { semester?: number; annual?: number; total?: number };
export type Fees = FeeSet & { ebd?: FeeSet };

export type Course = {
  id: string;
  name: string;
  /** Short display name, e.g. "B.Tech CSE" */
  short: string;
  level: ProgrammeLevel;
  degree: string;
  duration: string;
  eligibility: string;
  category: CategoryId;
  specialisations?: string[];
  info?: string;
  /** Set per college in colleges.ts */
  fees?: Fees;
};

const UG_SCI = "10+2 with Physics, Chemistry and Mathematics from a recognised board (minimum marks as per institution norms).";
const UG_BIO = "10+2 with Physics, Chemistry and Biology from a recognised board (minimum marks as per institution norms).";
const UG_ANY = "10+2 in any stream from a recognised board (minimum marks as per institution norms).";
const UG_COM = "10+2 (Commerce preferred) from a recognised board (minimum marks as per institution norms).";
const PG_ANY = "Bachelor's degree in any discipline from a recognised university (minimum marks as per institution norms).";

export const courses: Course[] = [
  // Engineering & Technology
  { id: "btech-cse", name: "B.Tech in Computer Science & Engineering", short: "B.Tech CSE", level: "Undergraduate", degree: "Bachelor of Technology", duration: "4 years", eligibility: UG_SCI, category: "engineering", specialisations: ["Artificial Intelligence & ML", "Data Science", "Cyber Security", "Cloud Computing"] },
  { id: "btech-ece", name: "B.Tech in Electronics & Communication Engineering", short: "B.Tech ECE", level: "Undergraduate", degree: "Bachelor of Technology", duration: "4 years", eligibility: UG_SCI, category: "engineering", specialisations: ["VLSI Design", "Embedded Systems", "IoT"] },
  { id: "btech-me", name: "B.Tech in Mechanical Engineering", short: "B.Tech ME", level: "Undergraduate", degree: "Bachelor of Technology", duration: "4 years", eligibility: UG_SCI, category: "engineering", specialisations: ["Automobile", "Robotics & Automation"] },
  { id: "btech-civil", name: "B.Tech in Civil Engineering", short: "B.Tech Civil", level: "Undergraduate", degree: "Bachelor of Technology", duration: "4 years", eligibility: UG_SCI, category: "engineering", specialisations: ["Structural Engineering", "Construction Management"] },
  { id: "mtech-cse", name: "M.Tech in Computer Science & Engineering", short: "M.Tech CSE", level: "Postgraduate", degree: "Master of Technology", duration: "2 years", eligibility: "B.Tech/B.E. in a relevant discipline from a recognised university.", category: "engineering" },
  { id: "diploma-engg", name: "Diploma in Engineering (Polytechnic)", short: "Diploma Engg.", level: "Diploma", degree: "Diploma", duration: "3 years", eligibility: "Class 10 from a recognised board.", category: "engineering", specialisations: ["Mechanical", "Civil", "Electrical", "Computer"] },

  // Management
  { id: "bba", name: "Bachelor of Business Administration", short: "BBA", level: "Undergraduate", degree: "Bachelor's Degree", duration: "3 years", eligibility: UG_ANY, category: "management", specialisations: ["Marketing", "Finance", "Human Resources", "Business Analytics"] },
  { id: "mba", name: "Master of Business Administration", short: "MBA", level: "Postgraduate", degree: "Master's Degree", duration: "2 years", eligibility: PG_ANY + " Entrance test score may be required.", category: "management", specialisations: ["Marketing", "Finance", "HR", "Operations", "Business Analytics"] },
  { id: "bba-microsoft", name: "BBA with Microsoft Certification", short: "BBA (Microsoft)", level: "Undergraduate", degree: "Bachelor's Degree", duration: "3 years", eligibility: UG_ANY, category: "management" },
  { id: "mba-capm-pwc", name: "MBA with Certificate Associate of Project Management & PwC Certification", short: "MBA (CAPM & PwC)", level: "Postgraduate", degree: "Master's Degree", duration: "2 years", eligibility: PG_ANY, category: "management" },
  { id: "dba", name: "Diploma in Business Administration", short: "DBA", level: "Diploma", degree: "Diploma", duration: "1 year", eligibility: UG_ANY, category: "management" },
  { id: "pgdm", name: "Post Graduate Diploma in Management", short: "PGDM", level: "Postgraduate", degree: "Post Graduate Diploma", duration: "2 years", eligibility: PG_ANY + " Entrance test score may be required.", category: "management", specialisations: ["Marketing", "Finance", "International Business"] },

  // Medical & Healthcare
  { id: "bpharm", name: "Bachelor of Pharmacy", short: "B.Pharm", level: "Undergraduate", degree: "Bachelor's Degree", duration: "4 years", eligibility: "10+2 with Physics, Chemistry and Biology/Mathematics from a recognised board.", category: "medical" },
  { id: "mpharm", name: "Master of Pharmacy", short: "M.Pharm", level: "Postgraduate", degree: "Master's Degree", duration: "2 years", eligibility: "B.Pharm from a recognised university.", category: "medical", specialisations: ["Pharmaceutics", "Pharmacology"] },
  { id: "dpharm", name: "Diploma in Pharmacy", short: "D.Pharm", level: "Diploma", degree: "Diploma", duration: "2 years", eligibility: "10+2 with Physics, Chemistry and Biology/Mathematics.", category: "medical" },
  { id: "bsc-nursing", name: "B.Sc in Nursing", short: "B.Sc Nursing", level: "Undergraduate", degree: "Bachelor of Science", duration: "4 years", eligibility: UG_BIO, category: "medical" },
  { id: "bpt", name: "Bachelor of Physiotherapy", short: "BPT", level: "Undergraduate", degree: "Bachelor's Degree", duration: "4.5 years (incl. internship)", eligibility: UG_BIO, category: "medical" },
  { id: "bmlt", name: "B.Sc in Medical Laboratory Technology", short: "B.Sc MLT", level: "Undergraduate", degree: "Bachelor of Science", duration: "3 years", eligibility: UG_BIO, category: "medical" },

  // Arts & Humanities
  { id: "ba-english", name: "B.A. in English", short: "B.A. English", level: "Undergraduate", degree: "Bachelor of Arts", duration: "3 years", eligibility: UG_ANY, category: "arts" },
  { id: "ba-psychology", name: "B.A. in Psychology", short: "B.A. Psychology", level: "Undergraduate", degree: "Bachelor of Arts", duration: "3 years", eligibility: UG_ANY, category: "arts" },
  { id: "bjmc", name: "Bachelor of Journalism & Mass Communication", short: "BJMC", level: "Undergraduate", degree: "Bachelor's Degree", duration: "3 years", eligibility: UG_ANY, category: "arts", specialisations: ["Digital Media", "Broadcast Journalism", "Advertising & PR"] },
  { id: "ma-english", name: "M.A. in English", short: "M.A. English", level: "Postgraduate", degree: "Master of Arts", duration: "2 years", eligibility: PG_ANY, category: "arts" },
  { id: "ba", name: "Bachelor of Arts", short: "B.A.", level: "Undergraduate", degree: "Bachelor of Arts", duration: "3 years", eligibility: UG_ANY, category: "arts" },
  { id: "ba-jmc", name: "B.A. in Journalism & Mass Communication", short: "B.A. (JMC)", level: "Undergraduate", degree: "Bachelor of Arts", duration: "3 years", eligibility: UG_ANY, category: "arts" },
  { id: "ma-jmc", name: "M.A. in Journalism & Mass Communication", short: "M.A. (JMC)", level: "Postgraduate", degree: "Master of Arts", duration: "2 years", eligibility: PG_ANY, category: "arts" },
  { id: "ma-history", name: "M.A. in History", short: "M.A. History", level: "Postgraduate", degree: "Master of Arts", duration: "2 years", eligibility: PG_ANY, category: "arts" },
  { id: "ma-sociology", name: "M.A. in Sociology", short: "M.A. Sociology", level: "Postgraduate", degree: "Master of Arts", duration: "2 years", eligibility: PG_ANY, category: "arts" },
  { id: "ma-hindi", name: "M.A. in Hindi", short: "M.A. Hindi", level: "Postgraduate", degree: "Master of Arts", duration: "2 years", eligibility: PG_ANY, category: "arts" },
  { id: "ma-economics", name: "M.A. in Economics", short: "M.A. Economics", level: "Postgraduate", degree: "Master of Arts", duration: "2 years", eligibility: PG_ANY, category: "arts" },
  { id: "ma-polsci", name: "M.A. in Political Science", short: "M.A. Political Sci.", level: "Postgraduate", degree: "Master of Arts", duration: "2 years", eligibility: PG_ANY, category: "arts" },
  { id: "mlib", name: "Master of Library & Information Science", short: "M.Lib", level: "Postgraduate", degree: "Master's Degree", duration: "2 years", eligibility: PG_ANY, category: "arts" },

  // Commerce
  { id: "bcom", name: "Bachelor of Commerce", short: "B.Com", level: "Undergraduate", degree: "Bachelor's Degree", duration: "3 years", eligibility: UG_COM, category: "commerce" },
  { id: "bcom-hons", name: "B.Com (Honours)", short: "B.Com (Hons)", level: "Undergraduate", degree: "Bachelor's Degree", duration: "3–4 years", eligibility: UG_COM, category: "commerce", specialisations: ["Accounting & Finance", "Banking & Insurance", "Taxation"] },
  { id: "mcom", name: "Master of Commerce", short: "M.Com", level: "Postgraduate", degree: "Master's Degree", duration: "2 years", eligibility: "B.Com or equivalent from a recognised university.", category: "commerce" },

  // Computer Applications
  { id: "bca", name: "Bachelor of Computer Applications", short: "BCA", level: "Undergraduate", degree: "Bachelor's Degree", duration: "3 years", eligibility: UG_ANY + " Mathematics may be preferred.", category: "computer-applications", specialisations: ["Data Analytics", "Cloud & DevOps", "Full Stack Development"] },
  { id: "mca", name: "Master of Computer Applications", short: "MCA", level: "Postgraduate", degree: "Master's Degree", duration: "2 years", eligibility: "BCA / B.Sc / B.Com with Mathematics at 10+2 or graduation level.", category: "computer-applications", specialisations: ["AI & ML", "Cyber Security"] },
  { id: "bca-microsoft", name: "BCA with Microsoft Certification", short: "BCA (Microsoft)", level: "Undergraduate", degree: "Bachelor's Degree", duration: "3 years", eligibility: UG_ANY, category: "computer-applications" },
  { id: "mca-microsoft", name: "MCA with Microsoft Certification", short: "MCA (Microsoft)", level: "Postgraduate", degree: "Master's Degree", duration: "2 years", eligibility: "BCA / B.Sc / B.Com with Mathematics at 10+2 or graduation level.", category: "computer-applications" },
  { id: "dca", name: "Diploma in Computer Applications", short: "DCA", level: "Diploma", degree: "Diploma", duration: "1 year", eligibility: UG_ANY, category: "computer-applications" },
  { id: "bsc-it", name: "B.Sc in Information Technology", short: "B.Sc IT", level: "Undergraduate", degree: "Bachelor of Science", duration: "3 years", eligibility: UG_SCI, category: "computer-applications" },

  // Science
  { id: "bsc-pcm", name: "B.Sc in Physics, Chemistry & Mathematics", short: "B.Sc PCM", level: "Undergraduate", degree: "Bachelor of Science", duration: "3 years", eligibility: UG_SCI, category: "science" },
  { id: "bsc-biotech", name: "B.Sc in Biotechnology", short: "B.Sc Biotech", level: "Undergraduate", degree: "Bachelor of Science", duration: "3 years", eligibility: UG_BIO, category: "science" },
  { id: "bsc-maths", name: "B.Sc in Mathematics", short: "B.Sc Maths", level: "Undergraduate", degree: "Bachelor of Science", duration: "3 years", eligibility: UG_SCI, category: "science" },
  { id: "msc-data-science", name: "M.Sc in Data Science", short: "M.Sc Data Science", level: "Postgraduate", degree: "Master of Science", duration: "2 years", eligibility: "Bachelor's degree from a recognised university (Mathematics/Statistics/Computer background preferred).", category: "science" },
  { id: "msc-maths", name: "M.Sc in Mathematics", short: "M.Sc Maths", level: "Postgraduate", degree: "Master of Science", duration: "2 years", eligibility: "Bachelor's degree with Mathematics from a recognised university.", category: "science" },
  { id: "msc-chemistry", name: "M.Sc in Chemistry", short: "M.Sc Chemistry", level: "Postgraduate", degree: "Master of Science", duration: "2 years", eligibility: "B.Sc with Chemistry from a recognised university.", category: "science" },

  // Education
  { id: "bed", name: "Bachelor of Education", short: "B.Ed", level: "Undergraduate", degree: "Bachelor's Degree", duration: "2 years", eligibility: PG_ANY, category: "education" },
  { id: "med", name: "Master of Education", short: "M.Ed", level: "Postgraduate", degree: "Master's Degree", duration: "2 years", eligibility: "B.Ed from a recognised university.", category: "education" },
  { id: "decce", name: "Diploma in Early Childhood Care & Education", short: "DECCE", level: "Diploma", degree: "Diploma", duration: "1 year", eligibility: UG_ANY, category: "education" },
  { id: "deled", name: "Diploma in Elementary Education", short: "D.El.Ed", level: "Diploma", degree: "Diploma", duration: "2 years", eligibility: UG_ANY, category: "education" },

  // One-year diplomas offered by GKU Online (January 2027 fee sheet)
  { id: "dlib", name: "Diploma in Library Science", short: "Diploma in Library Science (D.Lib)", level: "Diploma", degree: "Diploma", duration: "1 year", eligibility: UG_ANY, category: "arts" },
  { id: "diploma-journalism", name: "Diploma in Journalism & Reporting", short: "Diploma in Journalism & Reporting", level: "Diploma", degree: "Diploma", duration: "1 year", eligibility: UG_ANY, category: "arts" },
  { id: "diploma-gda", name: "Diploma in General Duty Assistant", short: "Diploma in General Duty Assistant", level: "Diploma", degree: "Diploma", duration: "1 year", eligibility: UG_ANY, category: "medical" },
  { id: "diploma-hrm", name: "Diploma in Human Resource Management", short: "Diploma in Human Resource Management", level: "Diploma", degree: "Diploma", duration: "1 year", eligibility: UG_ANY, category: "management" },
  { id: "diploma-front-office", name: "Diploma in Front Office Management", short: "Diploma in Front Office Management", level: "Diploma", degree: "Diploma", duration: "1 year", eligibility: UG_ANY, category: "management" },
  { id: "diploma-digital-marketing", name: "Diploma in Digital Marketing", short: "Diploma in Digital Marketing", level: "Diploma", degree: "Diploma", duration: "1 year", eligibility: UG_ANY, category: "management" },
];

export const courseById = (id: string) => {
  const c = courses.find((x) => x.id === id);
  if (!c) throw new Error(`Unknown course id "${id}" in college data`);
  return c;
};
