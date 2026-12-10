/**
 * Lists shown on a programme page that the photo plan must also know about
 * (so every card gets its own photo): specialisations and "Know more" sections.
 */
import type { CuProgramme } from "./cuProgrammes";

export function whoFor(level: string) {
  if (level === "Postgraduate") return ["Graduates in a related field", "Working professionals seeking promotion", "Government job aspirants", "Future lecturers & researchers"];
  if (level === "Diploma") return ["Students after 10+2", "Job seekers wanting quick skills", "Working people upskilling", "Small business owners"];
  return ["Students after 10+2", "Working professionals without a degree", "Government job aspirants", "Anyone restarting their studies"];
}

export function genericSections(level: string) {
  return [
    { heading: "Key Highlights", labels: ["UGC-entitled online degree", "Live & recorded classes on the LMS", "Exams on weekends", "Degree & marksheets on DigiLocker", "Free counselling and 24×7 support"] },
    { heading: "Ideal Candidates", labels: whoFor(level) },
    { heading: "Teaching Methodology", labels: ["Live Interactive Classes", "Recorded Video Lectures", "Learning Management System (LMS)", "Case Studies & Assignments", "Industry Expert Sessions"] },
    { heading: "Benefits & Advantages", labels: ["Study anytime, anywhere", "Keep earning while you learn", "Same value as a regular degree", "No need to relocate", "Lower overall cost"] },
    { heading: "Documents Required", labels: ["Aadhaar card / ID proof", "Address proof", "Class 10 & 12 marksheets", ...(level === "Postgraduate" ? ["Graduation marksheet & degree"] : []), "Passport-size photograph"] },
    { heading: "Career Assistance", labels: ["Resume building", "Mock interviews", "LinkedIn profile help", "Job opportunity guidance"] },
  ];
}

/** "Know more" cards: the university's own sections, topped up with general ones. */
export function knowMoreFor(cu: CuProgramme | undefined, level: string) {
  const own = cu?.sections ?? [];
  if (own.length >= 4) return own;
  const have = new Set(own.map((x) => x.heading));
  return [...own, ...genericSections(level).filter((g) => !have.has(g.heading))].slice(0, 6);
}

/** Specialisation cards for a programme page. */
export function specialisationsFor(cu: CuProgramme | undefined, ref: CuProgramme | undefined, uniPage: boolean, catalogue: string[]) {
  if (cu?.specialisations.length) return cu.specialisations;
  const names = !uniPage && ref?.specialisations.length ? ref.specialisations.map((x) => x.name) : catalogue;
  return names.map((name) => ({ name, electives: [] as { sem: string; subjects: string[] }[] }));
}
