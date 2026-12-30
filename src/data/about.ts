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

/** General wording from the client's draft. Replace with real milestones and partnership dates when available. */
export const journey = [
  { year: "2019", title: "The Foundation", text: "The beginning of College Universe. We started with a vision to guide students towards better higher education opportunities." },
  { year: "2020", title: "Building Trust", text: "Focused on strengthening our student counselling process and creating a reliable foundation." },
  { year: "2021", title: "Expanding Our Reach", text: "Continued to expand our educational guidance services and connect with more aspiring students." },
  { year: "2022", title: "Partnership Development", text: "Focused on building university relationships and expanding the range of academic opportunities." },
  { year: "2023", title: "Growing Opportunities", text: "Continued to strengthen our presence in the higher education and online learning segment." },
  { year: "2024", title: "Strengthening Our Network", text: "Expanded our university network and worked towards improving the overall student experience." },
  { year: "2025", title: "Moving Forward Together", text: "Continued our growth through institutional associations, student engagement and improved admission guidance." },
  { year: "2026", title: "A Future of Possibilities", text: "Moving ahead with a stronger vision to connect more students with quality higher education opportunities." },
];
