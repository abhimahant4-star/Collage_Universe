/**
 * Programme detail pages (/universities/<uni>/programmes/<slug>; CU Online only for now).
 *
 * Each page covers exactly one programme from the course catalogue. The
 * industry-certified versions (Microsoft, triple certificate) have their own pages.
 * Fees, eligibility, duration and offering universities come from the course
 * and university data, so they stay in sync automatically.
 *
 * Curricula are indicative (typical subjects) — each university sets its own
 * final syllabus. Images are Unsplash photo ids.
 */

/** What an industry-certified version adds on top of the degree. */
export type Certification = {
  /** Slug of the regular course with the same degree */
  base: string;
  heading: string;
  text: string;
  /** When every item has a logo, the section shows large logo cards. */
  items: { title: string; text: string; logo?: { src: string; alt: string; width: number; height: number } }[];
  /** Practical modules taught next to the semester subjects (no separate credits). */
  modules?: { title: string; text: string }[];
};

export type ProgrammeContent = {
  slug: string;
  /** Course catalogue ids shown on this page. */
  courseIds: string[];
  title: string;
  tagline: string;
  hero: string;
  overview: string[];
  points: string[];
  certification?: Certification;
  highlights: { title: string; text: string; image: string }[];
  skills: string[];
  curriculum: { title: string; subjects: string[] }[];
  careers: { role: string; text: string; image: string }[];
  faqs: { q: string; a: string }[];
};

/* ── Photo pool (Indian students & professionals, Unsplash licence) ─────── */
const P = {
  laptopGirl: "1675664534136-51375fb40129",
  laptopGirl2: "1675664535418-959dd68004fd",
  laptopBoy: "1637589308599-3478cc55510d",
  typing: "1654262609484-76d1a8f3b016",
  redSteps: "1604177091072-b7b677a077f6",
  chairLaptop: "1686249959385-ee6c7dcdf0ec",
  homeLaptop: "1654063841940-76939eeb1c73",
  groupTable: "1682962232755-f1d051ddb638",
  friends: "1558023598-0afa967eac90",
  pairBook: "1637589316488-6d4c41b335cd",
  writingMen: "1686624386665-4cd01b96d0f6",
  meeting: "1577962917302-cd874c4e31d2",
  deskWoman: "1770627016447-cb9d29ed0398",
  blazer: "1770626899426-baed57609a30",
  suit: "1771244702701-6c9edac63255",
  grads: "1790339611806-1f50a1c443a6",
  grads2: "1790339613413-4908b5e9faff",
  grads3: "1790339614314-9514a4e40628",
  library: "1544456203-0af5a69f5789",
  notebook: "1757877151735-e48f41c26393",
  writingGirl: "1595987146581-b118732eb87a",
  outdoorStudy: "1682527896065-c457f0245ea8",
  bookshelf: "1616487095890-d4d1487a1d8b",
  campus: "1635246550194-11af93a2763f",
  suitsWalk: "1635246500840-4e3358bcd50d",
  // objects / places
  laptopDesk: "1501504905252-473c47e087f8",
  handWrite: "1434030216411-0b793f4b4173",
  code: "1516321318423-f06f85e504b3",
  notesTop: "1488190211105-8b0e65b80b4e",
  workspace: "1499951360447-b19be8fe80f5",
  books: "1521587760476-6c12a4b040da",
  libraryAisle: "1427504494785-3a9ca7044f45",
  libraryShelves: "1427504494785-3a9ca7044f45",
  maths: "1434030216411-0b793f4b4173",
  onlineClass: "1588196749597-9ff075ee6b5b",
  newsroom: "1499951360447-b19be8fe80f5",
  kids: "1595987146581-b118732eb87a",
  charts: "1460925895917-afdab827c52f",
  server: "1558494949-ef010cbdcc31",
  dataScreen: "1551288049-bebda4e38f71",
  camera: "1499951360447-b19be8fe80f5",
  mic: "1590602847861-f357a9332bbc",
  bank: "1601597111158-2fceff292cdc",
  calculator: "1554224155-6726b3ff858f",
  history: "1461360370896-922624d12aa1",
  parliament: "1635246500840-4e3358bcd50d",
  city: "1635246550194-11af93a2763f",
  hindiBooks: "1513475382585-d06e58bcb0e0",
};

/* ── Shared building blocks ─────────────────────────────────────────────── */
const commonHighlights = [
  { title: "UGC-entitled degree", text: "Equivalent to a regular, on-campus degree under UGC regulations — valid for government jobs and higher studies.", image: P.grads },
  { title: "Live & recorded classes", text: "Attend live sessions or watch recordings on the university LMS — learn around your job and family.", image: P.laptopGirl2 },
  { title: "Exams on weekends", text: "Online, proctored exams on Saturdays and Sundays, so you never need to take leave.", image: P.notebook },
  { title: "Degree on DigiLocker", text: "Marksheets and degree certificate issued digitally through NAD — share them instantly with employers.", image: P.deskWoman },
];

const faqsFor = (name: string, extra: { q: string; a: string }[] = []) => [
  ...extra,
  { q: `Is the online ${name} valid for government jobs?`, a: `Yes. Under the UGC (ODL & Online Programmes) Regulations, 2020, an online ${name} from a UGC-entitled university is equivalent to a regular degree and is valid for government jobs, competitive exams and higher studies.` },
  { q: "How are classes and exams conducted?", a: "Classes run on the university's Learning Management System (LMS) with live and recorded lectures, e-books and assignments. Exams are online and proctored, usually on weekends." },
  { q: "Can I study while working?", a: "Yes. The programme is designed for working professionals — you can study at your own pace and attend exams on weekends without leaving your job." },
  { q: "How do I apply?", a: "Submit an enquiry on this page. A College Universe counsellor will check your eligibility, compare universities and fees with you, and help you complete the online application and document upload." },
];

/* ── Programmes ─────────────────────────────────────────────────────────── */
const regular: ProgrammeContent[] = [
  /* MBA */
  {
    slug: "mba",
    courseIds: ["mba"],
    title: "Online MBA",
    tagline: "Become a future-ready business leader with the specialisation your career needs.",
    hero: P.meeting,
    overview: [
      "The Online MBA is a two-year, UGC-entitled postgraduate programme that builds strong foundations in management — marketing, finance, people, operations and strategy — and lets you specialise in the area that matches your career goals.",
      "Case studies, live projects and a final capstone help you apply every subject, while online classes let you keep working as you study.",
    ],
    points: ["Dual specialisation options", "Case studies, live projects & capstone", "UGC-entitled degree", "Career services with leading hiring partners"],
    highlights: [
      { title: "Choose your specialisation", text: "Marketing, Finance, HR, Operations, Business Analytics and more — study what your career needs.", image: P.groupTable },
      { title: "Learn from real business cases", text: "Case studies, simulations and live projects turn management theory into practical decisions.", image: P.meeting },
      ...commonHighlights,
    ],
    skills: ["Strategic thinking", "Financial analysis", "Marketing strategy", "Leadership & teamwork", "Data-driven decisions", "Project management"],
    curriculum: [
      { title: "Semester 1", subjects: ["Principles of Management & Organisational Behaviour", "Managerial Economics", "Financial Reporting & Analysis", "Marketing Management", "Business Communication", "Business Statistics"] },
      { title: "Semester 2", subjects: ["Financial Management", "Human Resource Management", "Operations Management", "Business Research Methods", "Legal Aspects of Business", "Management Information Systems"] },
      { title: "Semester 3", subjects: ["Strategic Management", "Entrepreneurship & Innovation", "Specialisation Elective I", "Specialisation Elective II", "Specialisation Elective III", "Summer Internship / Project"] },
      { title: "Semester 4", subjects: ["Business Ethics & Corporate Governance", "International Business", "Specialisation Elective IV", "Specialisation Elective V", "Capstone Project"] },
    ],
    careers: [
      { role: "Marketing Manager", text: "Plan campaigns, brands and growth strategy.", image: P.blazer },
      { role: "Financial Analyst", text: "Analyse performance, budgets and investments.", image: P.charts },
      { role: "HR Manager", text: "Lead hiring, people development and culture.", image: P.deskWoman },
      { role: "Operations Manager", text: "Run efficient processes and supply chains.", image: P.meeting },
      { role: "Business Analyst", text: "Turn data into business decisions.", image: P.dataScreen },
      { role: "Project Manager", text: "Deliver projects on time and on budget.", image: P.suit },
    ],
    faqs: faqsFor("MBA"),
  },

  /* BBA */
  {
    slug: "bba",
    courseIds: ["bba"],
    title: "Online BBA",
    tagline: "Start your business career right after 12th.",
    hero: P.groupTable,
    overview: [
      "The Online BBA is a three-year undergraduate degree that introduces you to how businesses work — management, marketing, accounting, finance, HR and entrepreneurship — while building communication and digital skills employers value.",
      "Case studies, group projects and presentations prepare you for your first management role, or for an MBA after graduation.",
    ],
    points: ["Start right after 10+2", "Foundation for MBA and management roles", "UGC-entitled degree", "Projects & internships built in"],
    highlights: [
      { title: "Business basics, done right", text: "Accounting, marketing, HR, economics and management — the full foundation of business.", image: P.handWrite },
      { title: "Projects & presentations", text: "Build confidence with case studies, group projects and business presentations.", image: P.friends },
      ...commonHighlights,
    ],
    skills: ["Business communication", "Accounting basics", "Marketing", "Team leadership", "MS Office & digital tools", "Problem solving"],
    curriculum: [
      { title: "Semester 1", subjects: ["Principles of Management", "Business Economics", "Financial Accounting", "Business Communication", "Computer Fundamentals"] },
      { title: "Semester 2", subjects: ["Organisational Behaviour", "Business Mathematics & Statistics", "Cost Accounting", "Marketing Fundamentals", "Environmental Studies"] },
      { title: "Semester 3", subjects: ["Human Resource Management", "Financial Management", "Business Law", "Management Information Systems"] },
      { title: "Semester 4", subjects: ["Operations Management", "Research Methodology", "Consumer Behaviour", "Entrepreneurship Development"] },
      { title: "Semester 5", subjects: ["Strategic Management", "Elective I", "Elective II", "Summer Training Project"] },
      { title: "Semester 6", subjects: ["International Business", "Elective III", "Elective IV", "Final Project"] },
    ],
    careers: [
      { role: "Business Development Executive", text: "Find clients and grow revenue.", image: P.suit },
      { role: "Marketing Executive", text: "Support campaigns, social media and sales.", image: P.blazer },
      { role: "HR Executive", text: "Help with hiring and employee relations.", image: P.deskWoman },
      { role: "Sales Manager", text: "Lead a team and hit sales targets.", image: P.suitsWalk },
      { role: "Operations Executive", text: "Keep daily business running smoothly.", image: P.meeting },
      { role: "Entrepreneur", text: "Start and run your own business.", image: P.chairLaptop },
    ],
    faqs: faqsFor("BBA"),
  },

  /* BCA */
  {
    slug: "bca",
    courseIds: ["bca"],
    title: "Online BCA",
    tagline: "Build a career in software and IT, one real project at a time.",
    hero: P.laptopBoy,
    overview: [
      "The Online BCA is a three-year undergraduate degree in computer applications. You learn programming, databases, web development, networking and cloud — and finish with real projects you can show employers.",
      "You also pick a specialisation from the third semester, so your degree matches the kind of IT job you want.",
    ],
    points: ["Programming from semester 1", "Specialise in data, cloud or full stack", "UGC-entitled degree", "Minor & major projects"],
    highlights: [
      { title: "Code from day one", text: "C, C++, Java, Python and web technologies — learn by building programs and apps.", image: P.code },
      { title: "Projects for your portfolio", text: "Minor and major projects give you real work to show recruiters.", image: P.typing },
      ...commonHighlights,
    ],
    skills: ["Programming (C, Java, Python)", "Databases & SQL", "Web development", "Cloud basics", "Data analytics", "Problem solving"],
    curriculum: [
      { title: "Semester 1", subjects: ["Computer Fundamentals", "Programming in C", "Mathematics I", "Digital Electronics", "Communication Skills"] },
      { title: "Semester 2", subjects: ["Data Structures", "Object-Oriented Programming with C++", "Mathematics II", "Web Design (HTML & CSS)", "Environmental Studies"] },
      { title: "Semester 3", subjects: ["Database Management Systems", "Java Programming", "Computer Networks", "Discrete Mathematics"] },
      { title: "Semester 4", subjects: ["Software Engineering", "Python Programming", "Web Technologies (JavaScript)", "Operating Systems"] },
      { title: "Semester 5", subjects: ["Cloud Computing", "Data Analytics", "Specialisation Elective I", "Minor Project"] },
      { title: "Semester 6", subjects: ["Artificial Intelligence & ML Fundamentals", "Cyber Security", "Specialisation Elective II", "Major Project"] },
    ],
    careers: [
      { role: "Software Developer", text: "Build applications and websites.", image: P.laptopBoy },
      { role: "Web Developer", text: "Create responsive, modern web apps.", image: P.code },
      { role: "Data Analyst", text: "Find insights in business data.", image: P.dataScreen },
      { role: "Cloud Support Associate", text: "Manage cloud services and deployments.", image: P.server },
      { role: "System Administrator", text: "Keep systems and networks running.", image: P.typing },
      { role: "IT Support Engineer", text: "Help teams solve technical problems.", image: P.chairLaptop },
    ],
    faqs: faqsFor("BCA"),
  },

  /* MCA */
  {
    slug: "mca",
    courseIds: ["mca"],
    title: "Online MCA",
    tagline: "Advance into software engineering, AI and cloud computing.",
    hero: P.typing,
    overview: [
      "The Online MCA is a two-year postgraduate degree for graduates who want a professional career in software. It covers advanced programming, algorithms, databases, cloud, machine learning and cyber security.",
      "You choose a specialisation in the second year and finish with a major project that shows employers what you can build.",
    ],
    points: ["Advanced programming & algorithms", "AI/ML and cyber security electives", "UGC-entitled degree", "Industry-style capstone project"],
    highlights: [
      { title: "Industry-relevant electives", text: "AI & machine learning, cloud computing and cyber security — skills in high demand.", image: P.server },
      { title: "Build a real capstone", text: "Finish with a major project that solves a real problem.", image: P.code },
      ...commonHighlights,
    ],
    skills: ["Advanced Java & Python", "Algorithms", "Cloud computing", "Machine learning", "Cyber security", "Software design"],
    curriculum: [
      { title: "Semester 1", subjects: ["Programming in Python", "Data Structures & Algorithms", "Database Systems", "Computer Networks", "Discrete Mathematics"] },
      { title: "Semester 2", subjects: ["Advanced Java Programming", "Operating Systems", "Software Engineering", "Web Technologies", "Design & Analysis of Algorithms"] },
      { title: "Semester 3", subjects: ["Machine Learning", "Cloud Computing", "Cyber Security", "Elective I", "Minor Project"] },
      { title: "Semester 4", subjects: ["Mobile Application Development", "Big Data Analytics", "Elective II", "Major Project"] },
    ],
    careers: [
      { role: "Software Engineer", text: "Design and build large applications.", image: P.typing },
      { role: "Full Stack Developer", text: "Work across front end and back end.", image: P.code },
      { role: "Cloud Engineer", text: "Build and manage cloud infrastructure.", image: P.server },
      { role: "ML Engineer", text: "Create models that learn from data.", image: P.dataScreen },
      { role: "Cyber Security Analyst", text: "Protect systems from attacks.", image: P.laptopBoy },
      { role: "Technical Lead", text: "Guide developer teams and architecture.", image: P.meeting },
    ],
    faqs: faqsFor("MCA", [
      { q: "Can I do an MCA without a BCA?", a: "Usually yes — graduates with Mathematics at 10+2 or graduation level (B.Sc, B.Com and others) are eligible at most universities. A counsellor can confirm for your degree." },
    ]),
  },

  /* ── Single programmes ── */
  {
    slug: "ba",
    courseIds: ["ba"],
    title: "Online BA",
    tagline: "A flexible arts degree that opens doors to government jobs, teaching and higher studies.",
    hero: P.outdoorStudy,
    overview: [
      "The Online BA is a three-year undergraduate degree in the humanities and social sciences. Study subjects such as English, History, Political Science, Economics and Sociology, and build strong reading, writing and analytical skills.",
      "It is one of the most popular degrees for government job aspirants and a direct path to M.A., B.Ed and civil-services preparation.",
    ],
    points: ["Lowest-cost online degree", "Ideal for competitive exam preparation", "Choose your subject combination", "Path to MA, B.Ed and more"],
    highlights: [
      { title: "Perfect for exam aspirants", text: "Subjects overlap with UPSC, SSC and state PSC syllabi — study for both together.", image: P.library },
      { title: "Choose your subjects", text: "Combine History, Political Science, Economics, Sociology, English and more.", image: P.books },
      ...commonHighlights,
    ],
    skills: ["Writing & communication", "Critical thinking", "Research", "Social awareness", "General knowledge", "Analysis"],
    curriculum: [
      { title: "Semester 1", subjects: ["English Communication", "Hindi / Punjabi Language", "History of India I", "Indian Constitution", "Environmental Studies"] },
      { title: "Semester 2", subjects: ["English Literature", "Principles of Economics", "Introduction to Sociology", "History of India II"] },
      { title: "Semester 3", subjects: ["Political Theory", "Indian Economy", "Elective Subject I", "Computer Awareness"] },
      { title: "Semester 4", subjects: ["Indian Government & Politics", "Social Problems in India", "Elective Subject II", "Personality Development"] },
      { title: "Semester 5", subjects: ["Modern World History", "Public Administration", "Elective Subject III", "Discipline Elective"] },
      { title: "Semester 6", subjects: ["International Relations", "Development Economics", "Elective Subject IV", "Project / Dissertation"] },
    ],
    careers: [
      { role: "Government Services", text: "Prepare for SSC, banking and state PSC exams.", image: P.suitsWalk },
      { role: "Teacher (after B.Ed)", text: "Teach in schools after a B.Ed.", image: P.notebook },
      { role: "Content Writer", text: "Write for websites, brands and media.", image: P.homeLaptop },
      { role: "Office Administrator", text: "Manage offices and records.", image: P.deskWoman },
      { role: "Social Worker", text: "Work with NGOs and communities.", image: P.friends },
      { role: "Customer Relations", text: "Support customers in service roles.", image: P.blazer },
    ],
    faqs: faqsFor("BA"),
  },
  {
    slug: "ba-jmc",
    courseIds: ["ba-jmc"],
    title: "Online BA in Journalism & Mass Communication",
    tagline: "Learn to report, write and create for print, TV, radio and digital media.",
    hero: P.camera,
    overview: [
      "The Online BA (JMC) is a three-year undergraduate degree in journalism and media. Learn reporting, editing, broadcast, advertising, public relations and digital content — the full media toolkit.",
      "Build a portfolio of articles, videos and campaigns as you study, and graduate ready for newsrooms, agencies and content teams.",
    ],
    points: ["Print, broadcast & digital media", "Portfolio-based learning", "Advertising & PR modules", "Internship / project in final year"],
    highlights: [
      { title: "Every media format", text: "Print, TV, radio, podcasts and social media — learn how each one tells a story.", image: P.mic },
      { title: "Build your portfolio", text: "Write, shoot and edit real stories you can show employers.", image: P.camera },
      ...commonHighlights,
    ],
    skills: ["News writing", "Editing", "Video production", "Social media", "Public relations", "Interviewing"],
    curriculum: [
      { title: "Semester 1", subjects: ["Introduction to Mass Communication", "Communication Skills", "History of Indian Media", "Computer Applications for Media"] },
      { title: "Semester 2", subjects: ["Reporting & Editing", "Photojournalism", "Media & Society", "Environmental Studies"] },
      { title: "Semester 3", subjects: ["Radio Journalism", "Advertising Principles", "Media Laws & Ethics", "Feature Writing"] },
      { title: "Semester 4", subjects: ["Television Journalism", "Public Relations", "Digital Media", "Media Research Basics"] },
      { title: "Semester 5", subjects: ["Film Studies", "Corporate Communication", "Data Journalism", "Elective"] },
      { title: "Semester 6", subjects: ["New Media & Content Strategy", "Media Management", "Internship / Final Project"] },
    ],
    careers: [
      { role: "Journalist / Reporter", text: "Report news for print, TV or online.", image: P.mic },
      { role: "Content Creator", text: "Create videos, posts and podcasts.", image: P.camera },
      { role: "Copywriter", text: "Write ads and brand content.", image: P.homeLaptop },
      { role: "PR Executive", text: "Manage brand reputation and media.", image: P.blazer },
      { role: "Social Media Manager", text: "Grow brands on social platforms.", image: P.laptopGirl },
      { role: "News Anchor", text: "Present news on TV and digital.", image: P.deskWoman },
    ],
    faqs: faqsFor("BA (JMC)"),
  },
  {
    slug: "bcom",
    courseIds: ["bcom"],
    title: "Online B.Com",
    tagline: "Master accounting, taxation and finance for a career in commerce.",
    hero: P.calculator,
    overview: [
      "The Online B.Com is a three-year undergraduate degree in commerce. Learn accounting, taxation, GST, auditing, banking and business law — the skills every business needs.",
      "It is a strong foundation for careers in accounts and finance, and for CA, CS, CMA, M.Com and MBA.",
    ],
    points: ["Accounting, tax & GST", "Banking & finance basics", "Path to CA, CS, M.Com, MBA", "Practical Tally / accounting software skills"],
    highlights: [
      { title: "Accounts & taxation", text: "From journal entries to income tax and GST — the core of every finance job.", image: P.calculator },
      { title: "Banking & finance", text: "Understand how banks, insurance and markets work.", image: P.bank },
      ...commonHighlights,
    ],
    skills: ["Accounting", "Taxation & GST", "Financial analysis", "Business law", "MS Excel", "Auditing basics"],
    curriculum: [
      { title: "Semester 1", subjects: ["Financial Accounting", "Business Economics", "Business Communication", "Environmental Studies"] },
      { title: "Semester 2", subjects: ["Corporate Accounting", "Business Law", "Business Mathematics", "Computer Applications in Business"] },
      { title: "Semester 3", subjects: ["Cost Accounting", "Company Law", "Business Statistics", "Banking & Insurance"] },
      { title: "Semester 4", subjects: ["Income Tax Law & Practice", "Management Accounting", "Financial Markets", "E-Commerce"] },
      { title: "Semester 5", subjects: ["Goods & Services Tax (GST)", "Auditing", "Financial Management", "Elective"] },
      { title: "Semester 6", subjects: ["Corporate Tax Planning", "International Business", "Elective", "Project"] },
    ],
    careers: [
      { role: "Accountant", text: "Manage books and financial records.", image: P.calculator },
      { role: "Tax Consultant", text: "Handle income tax and GST filing.", image: P.handWrite },
      { role: "Bank Officer", text: "Work in banking operations and sales.", image: P.bank },
      { role: "Financial Analyst", text: "Analyse business performance.", image: P.charts },
      { role: "Audit Assistant", text: "Support audits and compliance.", image: P.deskWoman },
      { role: "Insurance Advisor", text: "Advise clients on insurance plans.", image: P.blazer },
    ],
    faqs: faqsFor("B.Com"),
  },
  {
    slug: "mcom",
    courseIds: ["mcom"],
    title: "Online M.Com",
    tagline: "Deepen your expertise in finance, taxation and accounting.",
    hero: P.charts,
    overview: [
      "The Online M.Com is a two-year postgraduate degree for commerce graduates. It covers advanced accounting, corporate taxation, financial management, investment and research.",
      "Ideal for accounts and finance professionals seeking promotion, and for those preparing for teaching (UGC-NET) or a PhD.",
    ],
    points: ["Advanced accounting & tax", "Finance & investment electives", "Eligible for UGC-NET & PhD", "Dissertation / research project"],
    highlights: [
      { title: "Finance & taxation focus", text: "Corporate tax planning, GST, financial and portfolio management.", image: P.charts },
      { title: "Research & teaching path", text: "Builds the research base for UGC-NET, lecturer roles and PhD.", image: P.library },
      ...commonHighlights,
    ],
    skills: ["Advanced accounting", "Tax planning", "Financial management", "Investment analysis", "Research", "Reporting"],
    curriculum: [
      { title: "Semester 1", subjects: ["Advanced Financial Accounting", "Managerial Economics", "Organisational Behaviour", "Business Environment"] },
      { title: "Semester 2", subjects: ["Corporate Tax Planning", "Financial Management", "Research Methodology", "Statistical Analysis"] },
      { title: "Semester 3", subjects: ["Security Analysis & Portfolio Management", "GST & Customs Law", "International Finance", "Elective"] },
      { title: "Semester 4", subjects: ["Auditing & Assurance", "Strategic Management", "Elective", "Dissertation"] },
    ],
    careers: [
      { role: "Finance Manager", text: "Lead budgeting and financial planning.", image: P.charts },
      { role: "Tax Specialist", text: "Advise on corporate and indirect tax.", image: P.calculator },
      { role: "Lecturer (after NET)", text: "Teach commerce in colleges.", image: P.notebook },
      { role: "Investment Analyst", text: "Research stocks and portfolios.", image: P.dataScreen },
      { role: "Senior Accountant", text: "Own company accounts and reporting.", image: P.deskWoman },
      { role: "Banking Professional", text: "Grow into banking management.", image: P.bank },
    ],
    faqs: faqsFor("M.Com"),
  },
  ...(
    [
      ["ma-english", "Online M.A. English", "Study great literature and master the English language.", P.books, ["British, American and Indian writing in English", "Literary theory and criticism", "Linguistics and English Language Teaching"], ["British Poetry", "British Drama", "Literary Criticism & Theory", "Indian Writing in English", "American Literature", "Linguistics", "Post-Colonial Literature", "Women's Writing", "English Language Teaching", "Dissertation"], [["English Lecturer", P.notebook], ["Content Writer", P.homeLaptop], ["Editor", P.handWrite], ["Translator", P.library], ["Corporate Trainer", P.blazer], ["Communication Specialist", P.deskWoman]]],
      ["ma-history", "Online M.A. History", "Explore India's and the world's past — and prepare for teaching and civil services.", P.history, ["Ancient, medieval and modern Indian history", "World history and historiography", "Strong overlap with civil-services syllabi"], ["Historiography", "Ancient India", "Medieval India", "Modern India", "World History", "Indian National Movement", "History of Punjab", "Economic History of India", "Contemporary World", "Dissertation"], [["History Lecturer", P.notebook], ["Civil Services Aspirant", P.suitsWalk], ["Archivist", P.libraryShelves], ["Museum Curator", P.history], ["Researcher", P.library], ["Heritage Guide", P.campus]]],
      ["ma-economics", "Online M.A. Economics", "Understand markets, policy and development with economic analysis.", P.charts, ["Micro and macroeconomic theory", "Quantitative methods and econometrics", "Indian and international economy"], ["Microeconomic Theory", "Macroeconomic Theory", "Quantitative Methods", "Indian Economy", "Public Economics", "International Economics", "Development Economics", "Econometrics", "Monetary Economics", "Dissertation"], [["Economist", P.charts], ["Policy Analyst", P.suit], ["Economics Lecturer", P.notebook], ["Research Associate", P.dataScreen], ["Banking Professional", P.bank], ["Data Analyst", P.laptopBoy]]],
      ["ma-polsci", "Online M.A. Political Science", "Understand governance, politics and international relations.", P.parliament, ["Political thought, Indian and Western", "Indian government, public administration and foreign policy", "Very useful for UPSC and state PSC exams"], ["Western Political Thought", "Indian Political Thought", "Comparative Politics", "International Relations", "Indian Government & Politics", "Public Administration", "Research Methods", "Indian Foreign Policy", "Human Rights", "Dissertation"], [["Civil Services Aspirant", P.suitsWalk], ["Political Analyst", P.suit], ["Lecturer", P.notebook], ["Policy Researcher", P.library], ["Journalist", P.mic], ["NGO Programme Officer", P.friends]]],
      ["ma-sociology", "Online M.A. Sociology", "Study society, communities and social change in India.", P.city, ["Sociological theory, classical and contemporary", "Indian society, rural and urban sociology", "Research methods and fieldwork"], ["Classical Sociological Theory", "Indian Society", "Research Methodology", "Rural Sociology", "Urban Sociology", "Social Stratification", "Gender & Society", "Sociology of Development", "Contemporary Theory", "Dissertation"], [["Social Researcher", P.library], ["NGO Manager", P.friends], ["Lecturer", P.notebook], ["HR Professional", P.deskWoman], ["Community Development Officer", P.campus], ["Counsellor", P.blazer]]],
      ["ma-hindi", "Online M.A. Hindi", "हिंदी भाषा और साहित्य में स्नातकोत्तर — teach, write and translate.", P.hindiBooks, ["History of Hindi literature, poetry and prose", "Linguistics and literary criticism", "Functional Hindi, media writing and translation"], ["History of Hindi Literature", "Ancient & Medieval Hindi Poetry", "Modern Hindi Poetry", "Hindi Prose: Novel & Story", "Drama & Theatre", "Hindi Linguistics", "Literary Criticism", "Functional Hindi", "Media Writing & Translation", "Dissertation"], [["Hindi Lecturer", P.notebook], ["Hindi Officer (Rajbhasha)", P.suit], ["Translator", P.library], ["Content Writer", P.homeLaptop], ["Journalist", P.mic], ["Editor", P.handWrite]]],
      ["ma-jmc", "Online M.A. Journalism & Mass Communication", "Lead in news, digital media and corporate communication.", P.mic, ["Communication theory and media research", "Broadcast, digital and data journalism", "Advertising, PR and corporate communication"], ["Communication Theories", "Print Journalism", "Broadcast Journalism", "Media Laws & Ethics", "Digital & Social Media", "Advertising & Brand Communication", "Corporate Communication & PR", "Media Research", "Documentary Production", "Dissertation / Project"], [["Senior Journalist", P.mic], ["Digital Media Manager", P.laptopGirl], ["PR Manager", P.blazer], ["Content Strategist", P.homeLaptop], ["Media Researcher", P.library], ["Producer", P.camera]]],
      ["msc-maths", "Online M.Sc Mathematics", "Advanced mathematics for teaching, research, analytics and finance.", P.maths, ["Pure mathematics: analysis, algebra and topology", "Applied mathematics: numerical methods and operations research", "Strong base for NET, PhD and data roles"], ["Real Analysis", "Abstract Algebra", "Complex Analysis", "Ordinary Differential Equations", "Topology", "Linear Algebra", "Partial Differential Equations", "Numerical Analysis", "Operations Research", "Project"], [["Mathematics Lecturer", P.notebook], ["Data Analyst", P.dataScreen], ["Actuarial Analyst", P.charts], ["Statistician", P.laptopBoy], ["Quantitative Analyst", P.calculator], ["Researcher", P.library]]],
      ["msc-data-science", "Online M.Sc Data Science", "Turn data into decisions with statistics, Python and machine learning.", P.dataScreen, ["Statistics, Python and SQL foundations", "Machine learning, deep learning and NLP", "Big data, cloud and a capstone project"], ["Statistics for Data Science", "Python Programming", "Linear Algebra for ML", "Databases & SQL", "Machine Learning", "Data Visualisation", "Big Data Technologies", "Deep Learning", "Natural Language Processing", "Capstone Project"], [["Data Scientist", P.dataScreen], ["Data Analyst", P.laptopBoy], ["ML Engineer", P.typing], ["Business Intelligence Analyst", P.charts], ["Data Engineer", P.server], ["AI Specialist", P.code]]],
      ["mlib", "Online Master of Library & Information Science", "Manage libraries, information and digital knowledge systems.", P.libraryShelves, ["Knowledge organisation and information retrieval", "Digital libraries and ICT", "Library management and research"], ["Knowledge Organisation", "Information Sources & Services", "Library Management", "ICT in Libraries", "Information Retrieval", "Digital Libraries", "Research Methodology", "Dissertation"], [["Librarian", P.libraryShelves], ["Information Officer", P.deskWoman], ["Documentation Officer", P.handWrite], ["Digital Archivist", P.typing], ["Knowledge Manager", P.meeting], ["Library Lecturer (after NET)", P.notebook]]],
    ] as const
  ).map(([id, title, tagline, hero, points, subjects, careers]) => pgArts(id, title, tagline, hero, [...points], [...subjects], careers.map(([r, i]) => [r, i] as [string, string]))),
  ...(
    [
      ["dba", "Online Diploma in Business Administration", "A one-year diploma to start your business and management career.", P.handWrite, ["Principles of Management", "Business Communication", "Accounting for Managers", "Marketing Basics"], ["Human Resource Basics", "Business Environment", "Entrepreneurship", "Project"], [["Office Executive", P.deskWoman], ["Sales Executive", P.suit], ["Business Assistant", P.meeting], ["Entrepreneur", P.chairLaptop]]],
      ["dca", "Online Diploma in Computer Applications", "A one-year diploma in practical computer and office skills.", P.laptopDesk, ["Computer Fundamentals", "MS Office (Word, Excel, PowerPoint)", "Internet & Email", "Programming Basics"], ["Database Basics", "Web Design", "Accounting Software (Tally)", "Project"], [["Computer Operator", P.typing], ["Data Entry Executive", P.homeLaptop], ["Office Assistant", P.deskWoman], ["IT Support", P.laptopBoy]]],
      ["decce", "Online Diploma in Early Childhood Care & Education", "A one-year diploma to teach and care for young children.", P.kids, ["Child Development", "Early Childhood Care", "Health & Nutrition", "Play-Based Learning"], ["Curriculum Planning", "Child Psychology", "Inclusive Education", "Practicum"], [["Pre-school Teacher", P.kids], ["Day-care Supervisor", P.friends], ["Teaching Assistant", P.notebook], ["Pre-school Entrepreneur", P.chairLaptop]]],
    ] as const
  ).map(([id, title, tagline, hero, s1, s2, careers]) => diploma(id, title, tagline, hero, [...s1], [...s2], careers.map(([r, i]) => [r, i] as [string, string]))),
];

/* ── Industry-certified versions: same degree, own page ─────────────────── */
function certified(base: string, own: Omit<Partial<ProgrammeContent>, "certification"> & Pick<ProgrammeContent, "slug" | "title" | "tagline" | "hero" | "overview" | "points"> & { certification: Omit<Certification, "base">; extraHighlights: ProgrammeContent["highlights"]; extraSkills: string[]; ask: { q: string; a: string }[] }): ProgrammeContent {
  const b = regular.find((x) => x.slug === base)!;
  const { extraHighlights, extraSkills, ask, certification, ...rest } = own;
  return {
    ...b,
    ...rest,
    courseIds: [own.slug],
    certification: { base, ...certification },
    highlights: [...extraHighlights, ...commonHighlights],
    skills: [...extraSkills, ...b.skills].slice(0, 6),
    faqs: faqsFor(own.title.replace(/^Online /, ""), ask),
  };
}

const industryCertified: ProgrammeContent[] = [
  certified("mba", {
    slug: "mba-capm-pwc",
    title: "Online MBA with Triple Certificate",
    tagline: "One MBA degree plus credentials from PwC, PMI and Harvard Business Publishing.",
    hero: P.suit,
    overview: ["The Online MBA with Triple Certificate is a two-year, UGC-entitled MBA with industry credentials from PwC, PMI and Harvard Business Publishing built into the programme."],
    points: ["PwC-taught finance subjects", "PMI-aligned CAPM training", "Harvard Business Publishing certificate", "UGC-entitled MBA degree"],
    certification: {
      heading: "Triple Industry Certification",
      text: "These credentials are part of this programme and come on top of your UGC-entitled MBA degree.",
      items: [
        { title: "PwC", logo: { src: "/logos/certifications/pwc.svg", alt: "PwC logo", width: 359, height: 174 }, text: "PwC co-creates and teaches two full MBA subjects, Financial Reporting & Analysis and Financial Management, and awards PwC-branded certificates." },
        { title: "Project Management Institute (PMI)", logo: { src: "/logos/certifications/pmi.png", alt: "Project Management Institute logo", width: 501, height: 151 }, text: "23 hours of PMI-aligned project management training that prepares you for the CAPM exam, with a one-year PMI student membership." },
        { title: "Harvard Business Publishing", logo: { src: "/logos/certifications/harvard-business-publishing.svg", alt: "Harvard Business Publishing logo", width: 527, height: 190 }, text: "A certificate in business strategy, along with Harvard ManageMentor learning modules." },
      ],
    },
    extraHighlights: [
      { title: "Learn finance from PwC", text: "Two full MBA subjects are co-created and taught by PwC professionals.", image: P.charts },
      { title: "Get ready for the CAPM exam", text: "23 hours of project management training gives you the learning hours needed for the CAPM exam.", image: P.suit },
    ],
    extraSkills: ["Project management", "Financial reporting"],
    ask: [
      { q: "Which certificates are included in this MBA?", a: "PwC-branded certificates for two finance subjects, PMI-aligned project management training that prepares you for the CAPM exam, and a Harvard Business Publishing certificate in business strategy." },
      { q: "Is the CAPM certification itself included?", a: "The programme includes the training and a one-year PMI student membership. CAPM is awarded by PMI after you pass its exam. Our counsellor can confirm the current exam fee." },
    ],
  }),
  certified("bba", {
    slug: "bba-microsoft",
    title: "Online BBA with Microsoft",
    tagline: "A business degree with GenAI skills and a co-branded Microsoft certificate.",
    hero: P.typing,
    overview: ["The Online BBA with Microsoft is a three-year, UGC-entitled business degree with practical GenAI modules and a co-branded Microsoft certificate."],
    points: ["Co-branded Microsoft certificate", "Hands-on GenAI modules", "24 specialisations to choose from", "UGC-entitled BBA degree"],
    certification: {
      heading: "Certificates included with this BBA",
      text: "You earn these along with your UGC-entitled BBA degree.",
      items: [
        { title: "Microsoft", text: "A co-branded certificate, issued jointly by Microsoft and an ed-tech partner." },
        { title: "NSDC", text: "A certificate from the National Skill Development Corporation that supports your profile in India." },
        { title: "Harvard Business Publishing", text: "A leadership certificate, earned through Harvard ManageMentor modules." },
      ],
      modules: [
        { title: "No-code app building", text: "Build and launch AI-powered prototypes with no-code tools. No coding is needed." },
        { title: "AI agents & apps", text: "Create AI agents and custom GPTs that research, communicate and solve problems." },
        { title: "Workflow automation", text: "Use AI and no-code tools to take care of repetitive office work." },
        { title: "AI for your career", text: "Use AI to improve your resume, prepare for interviews and find opportunities." },
      ],
    },
    extraHighlights: [
      { title: "GenAI for business", text: "Build AI agents, no-code apps and automations next to your management subjects.", image: P.typing },
      { title: "Three certificates", text: "Certificates from Microsoft with an ed-tech partner, NSDC and Harvard Business Publishing.", image: P.laptopGirl },
    ],
    extraSkills: ["GenAI tools", "Workflow automation"],
    ask: [
      { q: "What is in the BBA with Microsoft syllabus?", a: "The full 124-credit BBA syllabus over six semesters, plus practical GenAI modules on no-code apps, AI agents, workflow automation and AI for your career." },
      { q: "Which certificates do I get?", a: "A co-branded Microsoft certificate issued with an ed-tech partner, an NSDC certificate and a Harvard Business Publishing certificate. Our counsellor can confirm the certificates for the current batch." },
      { q: "Do I need a technical background?", a: "No. You can join after 10+2 in any stream, and the GenAI modules use no-code tools." },
    ],
  }),
  certified("bca", {
    slug: "bca-microsoft",
    title: "Online BCA with Microsoft",
    tagline: "A software degree with Microsoft Azure AI certification and GenAI skills.",
    hero: P.server,
    overview: ["The Online BCA with Microsoft is a three-year, UGC-entitled degree in computer applications with Microsoft Azure AI certification and practical GenAI modules."],
    points: ["Microsoft Azure AI certification", "15+ GenAI developer tools", "12-credit capstone project", "UGC-entitled BCA degree"],
    certification: {
      heading: "Certificates included with this BCA",
      text: "You earn these along with your UGC-entitled BCA degree.",
      items: [
        { title: "Microsoft Azure AI", text: "Get certified by Microsoft in Azure AI. Chandigarh University sponsors the exam; our counsellor will confirm the terms for your batch." },
        { title: "NSDC", text: "A certificate from the National Skill Development Corporation that supports your profile in India." },
        { title: "Harvard Business Publishing", text: "A leadership certificate, earned through Harvard ManageMentor modules." },
      ],
      modules: [
        { title: "Build AI agents", text: "Create agents that research, communicate and solve problems on their own." },
        { title: "Workflow automation", text: "Remove repetitive tasks with AI-powered automation and no-code tools." },
        { title: "Custom GPTs", text: "Design AI assistants made for your own projects and way of working." },
        { title: "GenAI developer tools", text: "Practise with 15+ tools used in modern, AI-driven software development." },
      ],
    },
    extraHighlights: [
      { title: "Microsoft Azure AI certification", text: "Prepare for the Microsoft Azure AI exam while you complete your degree.", image: P.server },
      { title: "15+ GenAI developer tools", text: "Build AI agents, custom GPTs and automations next to your computer subjects.", image: P.code },
    ],
    extraSkills: ["Microsoft Azure AI", "GenAI developer tools"],
    ask: [
      { q: "What is in the BCA with Microsoft syllabus?", a: "The full 120-credit BCA syllabus over six semesters, plus practical GenAI modules on AI agents, workflow automation, custom GPTs and 15+ developer tools." },
      { q: "Which Microsoft certification does this BCA prepare me for?", a: "It prepares you for Microsoft Azure AI certification. Our counsellor can confirm the exact exam and its terms for the current batch." },
      { q: "Do I need coding experience to join?", a: "No. You can join after 10+2, and programming is taught from the first semester." },
    ],
  }),
  certified("mca", {
    slug: "mca-microsoft",
    title: "Online MCA with Microsoft",
    tagline: "An MCA developed with Microsoft, with certifications that count as credits.",
    hero: P.laptopBoy,
    overview: ["The Online MCA with Microsoft is a two-year, UGC-entitled degree developed in collaboration with Microsoft, with GitHub, Azure and Power BI certifications inside the syllabus."],
    points: ["Certifications count as credits", "GitHub, Azure & Power BI", "Microsoft-certified trainers", "UGC-entitled MCA degree"],
    certification: {
      heading: "Microsoft certifications inside your MCA",
      text: "These are credit-bearing subjects of the degree, not extra classes. Everyone studies the first two; the rest depend on your specialisation.",
      items: [
        { title: "GitHub Foundations & Copilot", text: "GH-900 and GH-300 in semester 1, worth 4 credits." },
        { title: "Azure Fundamentals", text: "AZ-900 in semester 2, worth 4 credits." },
        { title: "Azure Administrator", text: "AZ-104, for the Cloud Computing specialisation." },
        { title: "Azure Developer", text: "AZ-204, for the Full Stack Development specialisation." },
        { title: "Power BI Data Analyst", text: "PL-300, for the Data Analytics specialisation." },
        { title: "Azure AI Fundamentals", text: "AI-900, for the AI & Machine Learning specialisation." },
      ],
    },
    extraHighlights: [
      { title: "Certifications in the syllabus", text: "Microsoft and GitHub certifications are taught as credit-bearing subjects of your MCA.", image: P.server },
      { title: "Learn from Microsoft-certified trainers", text: "12 hours of live, expert-led training with practice on GitHub, Azure and Power BI.", image: P.onlineClass },
    ],
    extraSkills: ["Microsoft Azure", "GitHub & Copilot", "Power BI"],
    ask: [
      { q: "Which Microsoft certifications are part of this MCA?", a: "GitHub Foundations and Copilot (GH-900, GH-300) and Azure Fundamentals (AZ-900) for everyone, plus one for your specialisation: Azure Administrator (AZ-104), Azure Developer (AZ-204), Power BI Data Analyst (PL-300) or Azure AI Fundamentals (AI-900)." },
      { q: "Can I do this MCA without a BCA?", a: "Yes, if you have a graduation degree with Mathematics, Business Mathematics, Programming or Statistics at 10+2 or graduation level. A counsellor can confirm for your degree." },
    ],
  }),
];

/** GKU Online diplomas. They have no page of their own, so no syllabus is listed (GKU has not supplied one). */
const gkuDiplomas: ProgrammeContent[] = [
  diploma("dlib", "Online Diploma in Library Science", "A one-year diploma in library work.", P.libraryShelves, [], [], []),
  diploma("diploma-journalism", "Online Diploma in Journalism & Reporting", "A one-year diploma in news writing and reporting.", P.mic, [], [], []),
  diploma("diploma-gda", "Online Diploma in General Duty Assistant", "A one-year diploma in patient-care support.", P.friends, [], [], []),
  diploma("diploma-hrm", "Online Diploma in Human Resource Management", "A one-year diploma in managing people at work.", P.meeting, [], [], []),
  diploma("diploma-front-office", "Online Diploma in Front Office Management", "A one-year diploma in reception and guest handling.", P.deskWoman, [], [], []),
  diploma("diploma-digital-marketing", "Online Diploma in Digital Marketing", "A one-year diploma in promoting businesses online.", P.laptopDesk, [], [], []),
];

export const programmes: ProgrammeContent[] = [...regular, ...industryCertified, ...gkuDiplomas];

/* ── Builders for similar programmes ───────────────────────────────────── */
function pgArts(id: string, title: string, tagline: string, hero: string, points: string[], subjects: string[], careers: [string, string][]): ProgrammeContent {
  const name = title.replace(/^Online /, "");
  const sems = id === "mlib" ? 2 : 4; // M.Lib is 1 year at some universities
  const perSem = Math.ceil(subjects.length / sems);
  return {
    slug: id,
    courseIds: [id],
    title,
    tagline,
    hero,
    overview: [
      `The ${title} is a UGC-entitled postgraduate programme. ${tagline}`,
      "Learn on the university's LMS with live and recorded lectures, e-library access and assignments — and take exams on weekends, so you can keep working while you study.",
    ],
    points: [...points, "Eligible for UGC-NET and PhD"],
    highlights: [
      { title: "In-depth subject knowledge", text: points[0], image: hero },
      { title: "Research & teaching path", text: "Prepare for UGC-NET, lecturer roles and a PhD with research methods and a dissertation.", image: P.library },
      ...commonHighlights,
    ],
    skills: ["Subject expertise", "Research", "Academic writing", "Critical analysis", "Presentation", "Teaching skills"],
    curriculum: Array.from({ length: sems }, (_, i) => i).map((i) => ({ title: `Semester ${i + 1}`, subjects: subjects.slice(i * perSem, (i + 1) * perSem) })).filter((s) => s.subjects.length),
    careers: careers.map(([role, image]) => ({ role, text: careerText(role), image })),
    faqs: faqsFor(name),
  };
}

function diploma(id: string, title: string, tagline: string, hero: string, s1: string[], s2: string[], careers: [string, string][]): ProgrammeContent {
  const name = title.replace(/^Online /, "");
  return {
    slug: id,
    courseIds: [id],
    title,
    tagline,
    hero,
    overview: [
      `The ${title} is a one-year, job-oriented programme. ${tagline}`,
      "It is open to anyone who has passed 10+2, is quick to complete, and can be a stepping stone to a full degree.",
    ],
    points: ["Complete in just 1 year", "Practical, job-ready skills", "Open after 10+2", "Low fees, easy instalments"],
    highlights: [
      { title: "Job-ready in one year", text: "Short, practical and focused on skills employers ask for.", image: hero },
      { title: "Learn by doing", text: "Assignments and a final project help you apply every module.", image: P.writingGirl },
      ...commonHighlights,
    ],
    skills: ["Practical skills", "Communication", "Computer literacy", "Teamwork"],
    curriculum: [
      { title: "Semester 1", subjects: s1 },
      { title: "Semester 2", subjects: s2 },
    ],
    careers: careers.map(([role, image]) => ({ role, text: careerText(role), image })),
    faqs: faqsFor(name),
  };
}

function careerText(role: string) {
  const r = role.toLowerCase();
  if (/lecturer|teacher|teaching/.test(r)) return "Teach in colleges and schools (NET / B.Ed as required).";
  if (/civil|government|officer/.test(r)) return "Work in government departments and services.";
  if (/writer|editor|content|copy/.test(r)) return "Create and edit content for media and brands.";
  if (/journalist|anchor|producer|media/.test(r)) return "Tell stories across news and digital media.";
  if (/research|analyst|scientist|statistic|economist/.test(r)) return "Analyse information and support decisions.";
  if (/librar|archiv|document|knowledge|information/.test(r)) return "Organise and manage information resources.";
  if (/entrepreneur/.test(r)) return "Start and grow your own venture.";
  return "Grow into a professional role in your field.";
}

/* ── Lookups ────────────────────────────────────────────────────────────── */
export const getProgramme = (slug: string) => programmes.find((p) => p.slug === slug);

/** Programme page slug for any course id. */
export const programmeSlugFor = (courseId: string) => programmes.find((p) => p.courseIds.includes(courseId))?.slug;

/** Up to three other courses of the same university; the certified versions stay on their own pages. */
export const relatedProgrammes = (slug: string, courses: { id: string }[]) => {
  const base = getProgramme(slug)?.certification?.base;
  return programmes.filter((x) => x.slug !== slug && x.slug !== base && !x.certification && x.courseIds.some((id) => courses.some((c) => c.id === id))).slice(0, 3);
};

/**
 * Universities whose programmes get their own detail pages. The client is
 * focusing on CU Online for now; add a slug here to give another university
 * programme pages (they are generated automatically).
 */
export const PROGRAMME_PAGE_UNIVERSITIES = ["cu-online"];
export const hasProgrammePages = (uniSlug: string) => PROGRAMME_PAGE_UNIVERSITIES.includes(uniSlug);

/** Where a programme link should go for a university: its programme page, or its course list. */
export const programmeHref = (uniSlug: string, courseId: string) => {
  const slug = programmeSlugFor(courseId);
  return slug && hasProgrammePages(uniSlug) ? `/universities/${uniSlug}/programmes/${slug}` : `/universities/${uniSlug}#courses`;
};
