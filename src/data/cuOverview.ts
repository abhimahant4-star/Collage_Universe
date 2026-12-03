/**
 * CU Online overview copy for its programme pages — written for this site
 * from the facts CU publishes on onlinecu.in (certifications, credits,
 * recognition). Shown only on /universities/cu-online/programmes/<slug>.
 */
export const cuOverview: Record<string, { heading: string; text: string[]; points: string[] }> = {
  mba: {
    heading: "A globally recognised online MBA from Chandigarh University",
    text: [
      "CU Online's MBA is a two-year, UGC-entitled and NAAC A+ accredited programme of 92 credits, combining core management subjects with a dual-specialisation choice from 25 in-demand areas.",
      "On the triple-certification track, PwC co-creates and teaches two full MBA subjects — Financial Reporting & Analysis and Financial Management — and awards PwC-branded certificates. Learners also get 23 hours of PMI-aligned project management training with a one-year PMI student membership, and a Harvard Business Publishing certificate in business strategy.",
      "You graduate with an MBA, global industry credentials and job-ready skills — and alumni status of a university ranked 19 in NIRF.",
    ],
    points: ["Triple industry credentials: Harvard, PMI & PwC", "UGC-entitled MBA, at par with on-campus degrees", "Alumni status of a top-ranked university (NIRF 19)", "Career support with 300+ hiring partners"],
  },
  bba: {
    heading: "A future-ready online BBA for modern business careers",
    text: [
      "CU Online's BBA is a three-year, 124-credit UGC-entitled programme with a GenAI-enhanced curriculum and 24 specialisations — from Marketing and Finance to Artificial Intelligence, Digital Marketing and Healthcare Management.",
      "Live industry projects run through the programme, two specialisation-based capstone projects build practical experience, and the Microsoft track adds certification preparation on top of the degree.",
    ],
    points: ["UGC-entitled BBA degree", "GenAI-enhanced, industry-aligned curriculum", "24 specialisations to choose from", "Career support with leading hiring partners"],
  },
  bca: {
    heading: "A globally recognised online BCA degree",
    text: [
      "CU Online's BCA is a three-year, 120-credit UGC-entitled programme in programming, databases, software engineering and IT systems, with GenAI and real-world software tools built into the curriculum.",
      "From the third semester you specialise in Data Science, Cloud Computing & Cyber Security, Agentic AI, UI/UX Design or AR & VR, and work on a live industry project. Learners can earn five global-standard certificates, including Microsoft (Azure AI), NSDC and Harvard Business Publishing.",
    ],
    points: ["UGC-entitled BCA degree", "5 global certificates incl. Microsoft, NSDC & Harvard", "GenAI-driven curriculum", "On-demand examinations"],
  },
  mca: {
    heading: "An industry-ready online MCA with Microsoft certifications built in",
    text: [
      "CU Online's MCA is a two-year, 80-credit UGC-entitled programme for graduates in computer applications, IT or engineering, with specialisations in Cloud Computing, Full Stack Development, Data Analytics, AI & Machine Learning and Agentic AI.",
      "Microsoft certifications are built into the programme, leadership skills come from Harvard ManageMentor modules, and project-based learning prepares you for software, data and cloud roles.",
    ],
    points: ["UGC-entitled MCA degree", "Microsoft certifications built in", "5 specialisation options", "Harvard ManageMentor leadership modules"],
  },
  "ba-jmc": {
    heading: "A future-ready online BA built for the modern workplace",
    text: [
      "CU Online's BA is a three-year, 120-credit UGC-entitled degree from a NAAC A+ accredited university, with a specialisation in Journalism & Mass Communication.",
      "All assignments and study material stay available on the LMS at all times, with 50+ live sessions and 200+ teaching-assistant sessions to support you.",
    ],
    points: ["UGC-entitled BA degree", "NAAC A+ accredited university", "Industry-aligned curriculum", "Career support with 300+ hiring partners"],
  },
};
for (const k of ["ma-english", "ma-economics", "ma-jmc"]) {
  cuOverview[k] = {
    heading: "A UGC-entitled online MA from Chandigarh University",
    text: [
      "CU Online's MA is a two-year, 80-credit UGC-entitled programme from a NAAC A+ accredited university, offered in Economics, English and Journalism & Mass Communication.",
      "Experienced faculty, industry sessions, on-demand examinations and strong LMS support help you study around work — with placement assistance and flexible fee options.",
    ],
    points: ["UGC-entitled & NAAC A+ accredited", "Choice of 3 specialisations", "On-demand examinations", "Placement assistance"],
  };
}
