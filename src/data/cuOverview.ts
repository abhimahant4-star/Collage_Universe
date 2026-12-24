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
      "You study marketing, finance, HR, operations and business analytics through real examples and case studies, and graduate with alumni status of a university ranked 19 in NIRF.",
    ],
    points: ["Dual specialisation from 25 areas", "UGC-entitled MBA, at par with on-campus degrees", "Alumni status of a top-ranked university (NIRF 19)", "Career support with 300+ hiring partners"],
  },
  "mba-capm-pwc": {
    heading: "An online MBA with PwC, PMI and Harvard credentials",
    text: [
      "This two-year, 92-credit MBA from Chandigarh University is UGC-entitled and includes industry credentials from PwC, PMI and Harvard Business Publishing.",
      "PwC co-creates and teaches two full MBA subjects, Financial Reporting & Analysis and Financial Management. You also get 23 hours of PMI-aligned project management training with a one-year PMI student membership, and a Harvard Business Publishing certificate in business strategy.",
    ],
    points: ["Credentials from PwC, PMI & Harvard", "23 hours of CAPM-aligned training", "UGC-entitled MBA degree", "Career support with 300+ hiring partners"],
  },
  "bba-microsoft": {
    heading: "A business degree with Microsoft skills built in",
    text: [
      "This three-year, 124-credit BBA from Chandigarh University is UGC-entitled and adds practical GenAI modules and a co-branded Microsoft certificate to your management subjects.",
      "You learn to build AI agents and no-code apps, automate routine work and use AI in your job search. NSDC and Harvard Business Publishing certificates are included too.",
    ],
    points: ["Co-branded Microsoft certificate", "Hands-on GenAI modules", "24 specialisations to choose from", "UGC-entitled BBA degree"],
  },
  "bca-microsoft": {
    heading: "A software degree with Microsoft Azure and AI built in",
    text: [
      "This three-year, 120-credit BCA from Chandigarh University is UGC-entitled and adds Microsoft Azure AI certification and practical GenAI modules to programming, databases and software engineering.",
      "You practise with 15+ GenAI developer tools, choose a specialisation from the third semester and finish with a 12-credit capstone project. NSDC and Harvard Business Publishing certificates are included too.",
    ],
    points: ["Microsoft Azure AI certification", "15+ GenAI developer tools", "12-credit capstone project", "UGC-entitled BCA degree"],
  },
  "mca-microsoft": {
    heading: "An online MCA developed in collaboration with Microsoft",
    text: [
      "This two-year, 80-credit MCA from Chandigarh University is UGC-entitled and developed in collaboration with Microsoft. The Microsoft certifications are credit-bearing subjects of the degree, not an add-on.",
      "You learn on GitHub, Azure and Power BI, get 12 hours of live training from Microsoft-certified professionals, and choose from four specialisations: Cloud Computing, Full Stack Development, Data Analytics, or AI & Machine Learning.",
    ],
    points: ["Microsoft certifications as credit subjects", "12 hours of live expert training", "4 specialisations to choose from", "UGC-entitled MCA degree"],
  },
  bba: {
    heading: "A future-ready online BBA for modern business careers",
    text: [
      "CU Online's BBA is a three-year, 124-credit UGC-entitled programme with a GenAI-enhanced curriculum and 24 specialisations — from Marketing and Finance to Artificial Intelligence, Digital Marketing and Healthcare Management.",
      "Live industry projects run through the programme, and two specialisation-based capstone projects build practical experience.",
    ],
    points: ["UGC-entitled BBA degree", "GenAI-enhanced, industry-aligned curriculum", "24 specialisations to choose from", "Career support with leading hiring partners"],
  },
  bca: {
    heading: "A globally recognised online BCA degree",
    text: [
      "CU Online's BCA is a three-year, 120-credit UGC-entitled programme in programming, databases, software engineering and IT systems, with GenAI and real-world software tools built into the curriculum.",
      "From the third semester you take the General track or specialise in Data Science, Cloud Computing & Cyber Security, Agentic AI, UI/UX Design or AR & VR, and work on a live industry project that you can show to recruiters.",
    ],
    points: ["UGC-entitled BCA degree", "6 study tracks from semester 3", "GenAI-driven curriculum", "On-demand examinations"],
  },
  mca: {
    heading: "An industry-ready online MCA from Chandigarh University",
    text: [
      "CU Online's MCA is a two-year, 80-credit UGC-entitled programme for graduates in computer applications, IT or engineering, with specialisations in Cloud Computing, Full Stack Development, Data Analytics, AI & Machine Learning and Agentic AI.",
      "Leadership skills come from Harvard ManageMentor modules, and project-based learning prepares you for software, data and cloud roles.",
    ],
    points: ["UGC-entitled MCA degree", "Project-based learning", "5 specialisation options", "Harvard ManageMentor leadership modules"],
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
const MA = {
  "ma-english": { name: "M.A. English", text: "You study British poetry, drama and fiction, Indian writing in English, literary theory, and post-colonial and women's writing across four semesters.", point: "British, Indian & post-colonial literature" },
  "ma-economics": { name: "M.A. Economics", text: "You study micro and macro economics, statistics, public and labour economics, and choose Econometrics or Public Policy and Governance in the third semester.", point: "Econometrics or Public Policy electives" },
  "ma-jmc": { name: "M.A. Journalism & Mass Communication", text: "You study print, television, radio and digital media, advertising and public relations, and finish with a 12-credit capstone project linked to a live industry project.", point: "12-credit capstone project" },
};
for (const [slug, m] of Object.entries(MA)) {
  cuOverview[slug] = {
    heading: `A UGC-entitled online ${m.name} from Chandigarh University`,
    text: [
      `CU Online's ${m.name} is a two-year, 80-credit UGC-entitled programme from a NAAC A+ accredited university.`,
      m.text,
    ],
    points: ["UGC-entitled & NAAC A+ accredited", m.point, "On-demand examinations", "Placement assistance"],
  };
}
cuOverview["msc-maths"] = {
  heading: "A UGC-entitled online M.Sc Mathematics from Chandigarh University",
  text: [
    "CU Online's M.Sc Mathematics is a two-year, 80-credit UGC-entitled programme from a NAAC A+ accredited university.",
    "You build a strong base in analysis, algebra and numerical methods in the first year, then choose Computational, Applied or Pure Mathematics in the second.",
  ],
  points: ["UGC-entitled & NAAC A+ accredited", "Choice of 3 specialisations", "On-demand examinations", "Placement assistance"],
};
cuOverview["msc-data-science"] = {
  heading: "A UGC-entitled online M.Sc Data Science from Chandigarh University",
  text: [
    "CU Online's M.Sc Data Science is a two-year, 80-credit UGC-entitled programme from a NAAC A+ accredited university, covering Python, big data, machine learning and deep learning.",
    "In the second year you specialise in Data Analytics, Agentic AI, Applied AI or Generative AI, and finish with a 12-credit capstone project linked to a live industry project.",
  ],
  points: ["UGC-entitled & NAAC A+ accredited", "Choice of 4 specialisations", "12-credit capstone project", "On-demand examinations"],
};
