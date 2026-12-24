/**
 * Documents for online admission, from the "Required Documents" sheet shared by
 * the client. The same list is used for every university.
 */
export type AdmissionDocument = { name: string; note?: string; optional?: boolean };

const SCHOOL: AdmissionDocument[] = [
  { name: "10th DMC", note: "Class 10 marksheet" },
  { name: "12th DMC", note: "Class 12 marksheet" },
];
const COMMON: AdmissionDocument[] = [
  { name: "Character certificate" },
  { name: "Migration certificate" },
  { name: "APAAR ID" },
  { name: "DEB ID" },
  { name: "Aadhaar card" },
  { name: "PAN card", optional: true },
  { name: "Passport-size photo" },
  { name: "Student's signature" },
  { name: "Student's e-mail ID" },
  { name: "Student's mobile number" },
  { name: "Alternative e-mail ID" },
  { name: "Alternative mobile number" },
];

export const admissionDocuments = [
  { level: "Undergraduate", title: "UG programmes", documents: [...SCHOOL, ...COMMON] },
  {
    level: "Postgraduate",
    title: "PG programmes",
    documents: [...SCHOOL, { name: "Bachelor's DMC", note: "All 3 years / 6 semesters" }, { name: "Bachelor's degree" }, ...COMMON],
  },
];

/** Every list, or only the one for a course level (diplomas start after 10+2, like UG courses). */
export const documentsFor = (level?: string) =>
  admissionDocuments.filter((d) => !level || d.level === (level === "Diploma" ? "Undergraduate" : level));
