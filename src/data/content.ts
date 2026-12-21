/** Marketing copy used on the home and about pages. Edit freely. */

/** Core College Universe benefits — shown on the home and about pages. */
export const benefits = [
  {
    icon: "degree",
    image: "1571260899304-425eee4c7efc",
    title: "UGC-entitled online degrees",
    text: "Earn your UG, PG or diploma online from established partner universities — without leaving your job or city.",
  },
  {
    icon: "govt",
    image: "1770626899426-baed57609a30",
    title: "Valid for government jobs",
    text: "UGC treats recognised online degrees as equivalent to regular degrees — valid for government jobs, private jobs, competitive exams and higher studies.",
  },
  {
    icon: "wes",
    image: "1675664534136-51375fb40129",
    title: "WES evaluation support",
    text: "Planning to study or work abroad? We guide you through getting your degree evaluated by World Education Services (WES).",
  },
  {
    icon: "digilocker",
    image: "1790339616267-3e7bd8aab5eb",
    title: "Degree on DigiLocker",
    text: "Access your marksheets and degree certificate digitally on DigiLocker, the Government of India document wallet.",
  },
  {
    icon: "weekend",
    image: "1434030216411-0b793f4b4173",
    title: "Exams on weekends",
    text: "Appear for exams on Saturdays and Sundays, so you never have to take leave from work.",
  },
  {
    icon: "online",
    image: "1516321318423-f06f85e504b3",
    title: "Assignments & tasks online",
    text: "Submit assignments, projects and tasks online from home — no travel, no paperwork.",
  },
  {
    icon: "job",
    image: "1654262609484-76d1a8f3b016",
    title: "Job assistance",
    text: "Get help with your resume, interview preparation and job opportunities after your degree.",
  },
  {
    icon: "support",
    image: "1770627016447-cb9d29ed0398",
    title: "24×7 support",
    text: "Questions about admission, classes or exams? Our team is available round the clock by call, WhatsApp and email.",
  },
] as const;

export type BenefitIcon = (typeof benefits)[number]["icon"];

/** "How online study works" timeline on the home page. */
export const studyFlow = [
  { title: "Choose your programme", text: "Compare universities, courses and fees with a College Universe counsellor and enrol online." },
  { title: "Attend online classes", text: "Join live and recorded classes on the university's learning platform from home." },
  { title: "Submit work online", text: "Complete assignments and tasks on the university's online platform from anywhere." },
  { title: "Weekend exams & degree", text: "Take exams on Saturdays or Sundays, earn a degree recognised like a regular one and access it on DigiLocker." },
];

export const testimonials = [
  {
    name: "Ananya S.",
    detail: "Online MBA student, working professional",
    quote:
      "I wanted an MBA without leaving my job. College Universe compared the fees of different universities for me, and the weekend exams make it easy to manage.",
  },
  {
    name: "Rahul M.",
    detail: "Online BCA student",
    quote:
      "My question was whether an online degree is valid for government jobs. The counsellor explained the UGC rules clearly and helped me pick the right university.",
  },
  {
    name: "Fatima K.",
    detail: "Parent of an online B.Com student",
    quote:
      "The team guided us through documents and fee options without any pressure, and they answered our calls even late in the evening.",
  },
];

export const admissionSteps = [
  { title: "Talk to a counsellor", text: "Share your qualification and goals — we suggest suitable online programmes." },
  { title: "Compare & choose", text: "Compare partner universities, fees and payment options side by side." },
  { title: "Enrol online", text: "Submit your documents and complete the admission process online." },
  { title: "Start learning", text: "Get your login, join classes and start your degree — with 24×7 support." },
];

export const homeFaqs = [
  {
    q: "Is an online degree valid for government jobs?",
    a: "Yes. Under the UGC (Open and Distance Learning Programmes and Online Programmes) Regulations, 2020, online degrees from recognised, UGC-entitled universities are treated as equivalent to regular degrees. They are accepted for government jobs, private jobs, competitive exams and higher studies. Always check that your specific programme appears on the UGC-DEB entitled list — our counsellors help you verify this before admission.",
  },
  {
    q: "What is WES and how do you help with it?",
    a: "World Education Services (WES) is an organisation that evaluates foreign degrees for study, work and immigration in the USA and Canada. Each application is evaluated individually by WES. We guide you through the process and the documents you need to request from your university.",
  },
  {
    q: "When are the exams held?",
    a: "Exams for the programmes we offer are scheduled on weekends (Saturday and Sunday), so working students can appear without taking leave. Exact dates are announced by the university.",
  },
  {
    q: "How do classes and assignments work?",
    a: "Classes are held online, and all assignments and tasks are submitted on the university's online learning platform.",
  },
  {
    q: "Do you help after admission?",
    a: "Yes. Our team provides 24×7 support during your programme and job assistance — resume, interview preparation and job opportunities — after your degree.",
  },
  {
    q: "Is there any charge for your counselling?",
    a: "No. Our admission counselling is free. You only pay the programme fees set by the university, and we explain the full fee details before you apply.",
  },
];

export const generalFaqs = homeFaqs.slice(0, 3);
