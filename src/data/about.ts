/** Text of the About page, as supplied by the client. Edit freely. */

export const aboutText = [
  "We are a student-focused educational platform designed to bring multiple universities and educational opportunities together under one roof. Our aim is to simplify the higher education journey by helping students explore different universities, discover suitable courses, and make informed decisions about their academic and professional futures.",
  "We believe that every student deserves access to quality education and the right guidance. Through our platform, we aim to connect students with universities, provide reliable information, and make the admission process easier, more convenient, and accessible.",
];

export type Leader = {
  role: "CEO" | "Director";
  /** Full name. Left empty until the client sends it; the page then shows only the designation. */
  name: string;
  designation: string;
  photo: string;
  /** Size of the photo file, so it is shown whole. */
  width: number;
  height: number;
  /** The line shown large above the message */
  lead: string;
  message: string[];
  closing: string;
};

export const leaders: Leader[] = [
  {
    role: "CEO",
    name: "",
    designation: "Chief Executive Officer",
    photo: "/leaders/ceo-hd.webp",
    width: 1448,
    height: 1086,
    lead: "Education is not just about earning a degree; it is about discovering opportunities, developing potential and creating a better future.",
    message: [
      "When we started College Universe, our vision was to make the journey of higher education easier, more accessible and more meaningful for students.",
      "We understand that choosing the right university and course is one of the most important decisions in a student's life. That's why we strive to provide the right guidance, reliable information and continuous support at every step.",
      "Our journey is driven by the trust of students, the dedication of our team and our commitment to making a positive difference in the education sector.",
      "I sincerely thank every student, parent, university partner and team member who has been part of our journey.",
    ],
    closing: "Warm regards,",
  },
  {
    role: "Director",
    name: "",
    designation: "Director",
    photo: "/leaders/director-hd.webp",
    width: 1199,
    height: 1312,
    lead: "At College Universe, we believe that the right guidance can transform a student's future.",
    message: [
      "Every student has different dreams, ambitions and career goals. Our responsibility is to understand those aspirations and help students explore the educational opportunities that align with their interests.",
      "Through our university associations and student-focused approach, we continuously work towards providing a smooth, transparent and supportive admission experience.",
      "Our commitment goes beyond admissions. We aim to build lasting relationships with students and support them in making confident academic decisions.",
      "Together, we are working towards a future where quality higher education becomes accessible to more students.",
    ],
    closing: "Best wishes,",
  },
];

export const purpose = {
  mission: [
    "Our mission is to make higher education accessible, convenient, and transparent for every aspiring student. We strive to connect students with multiple universities through a single platform, offering course information, admission guidance, and educational opportunities that help them make confident decisions.",
    "We are committed to simplifying the admission journey and supporting students at every step towards achieving their academic and career goals.",
  ],
  vision: [
    "Our vision is to become a trusted and leading educational platform that bridges the gap between students and universities.",
    "We aspire to create a future where students can explore diverse learning opportunities, access quality education, and choose the right academic path without limitations. We aim to empower the next generation through knowledge, technology, and educational excellence.",
  ],
  promise: [
    "Your dreams, our commitment.",
    "We promise to put students first by providing honest guidance, transparent information, supportive counselling and assistance throughout their admission journey.",
  ],
};

/** Wording from the picture the client sent. The client still has to confirm these figures are College Universe's own. */
export const journey: { year: string; points: string[] }[] = [
  { year: "2019", points: ["Started with a vision to eradicate the skill gap in the economy", "With 5 campuses in 3 cities"] },
  { year: "2020", points: ["Partnered with 8 campuses in 6 cities", "Team size increased from 50 to 175"] },
  { year: "2021", points: ["Launched BBA, MCA and Online MBA along with ongoing MBA/PGDM Program", "Running program successfully in 25 campuses in 19 cities", "Team size increased to 350+"] },
  { year: "2022", points: ["BCA, BA, B.Sc, B.Com to be launched", "The vision is to be present in 40+ cities PAN India across 60+ campuses", "To create a diversified employee pool in terms of locations and culture"] },
  // 2023 to 2025 are not in the picture: they follow the client's earlier draft, without figures.
  { year: "2023", points: ["Strengthened our presence in higher education and online learning", "Growing opportunities for students to study from anywhere", "More focus on career-oriented UG and PG programmes"] },
  { year: "2024", points: ["Expanded our university network", "Improved the overall student experience", "Simpler admission support, from enquiry to enrolment"] },
  { year: "2025", points: ["Continued growth through institutional associations", "Stronger student engagement and counselling", "Improved admission guidance at every step"] },
  { year: "2026", points: ["The vision is to celebrate 200,000 student journeys", "Capture 1% of India's Higher Education Market Share", "Presence across 100+ cities pan India"] },
];
