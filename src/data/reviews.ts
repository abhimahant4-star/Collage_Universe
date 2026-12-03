/**
 * Student reviews shown on the home page.
 *
 * To add a real review: put the student's photo in public/reviews/ (e.g.
 * public/reviews/priya.jpg) and set `photo: "/reviews/priya.jpg"`. Leave
 * `photo` out when there is no picture — the card then shows the student's
 * initials. Remove `sample: true` from real reviews; while any sample is left,
 * a small "sample reviews" note is shown.
 */
export type Review = {
  name: string;
  /** e.g. "Online MBA" */
  programme: string;
  /** University slug, e.g. "cu-online" — shows the university logo */
  university?: string;
  /** City or job, optional */
  detail?: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  photo?: string;
  /** Larger photo (e.g. at convocation) — the first review with one is shown as the featured card */
  cover?: string;
  coverAlt?: string;
  /** Small gold badge on the featured photo */
  badge?: string;
  sample?: boolean;
};

export const reviews: Review[] = [
  {
    name: "Baljit Singh",
    programme: "Online M.A. JMC",
    university: "cu-online",
    detail: "M.A. Journalism & Mass Communication graduate",
    rating: 5,
    text: "Receiving my MA-JMC degree at the convocation ceremony was one of the proudest moments of my academic journey. I chose this programme to develop my knowledge of journalism, mass communication and digital media. College Universe, Fazilka, guided me in selecting Chandigarh University Online and supported me throughout my studies. The programme helped me strengthen my communication skills and understanding of the media industry. I am thankful to the College Universe team for their continuous guidance and assistance with assignments, examinations and university-related queries. Completing this journey and holding my degree at convocation is truly a memorable achievement for me.",
    photo: "/reviews/baljit-singh-face.webp",
    cover: "/reviews/baljit-singh.webp",
    coverAlt: "Baljit Singh holding his degree at the 9th CU Online Convocation, Chandigarh University",
    badge: "9th CU Online Convocation · Nov 2026",
  },
  {
    name: "Parveen Angi",
    programme: "Online M.A. Economics",
    university: "cu-online",
    detail: "M.A. Economics graduate",
    rating: 5,
    text: "I chose MA Economics to develop a deeper understanding of economic theories, financial systems and market behaviour. College Universe, Fazilka, recommended Chandigarh University Online and guided me through every step of the admission process. The programme provided a valuable learning experience and strengthened my analytical and critical-thinking skills. After successfully completing my degree, I feel confident and proud of my achievement. I am also thankful to College Universe, Fazilka, for their continuous support in resolving my queries related to assignments, examinations, LMS and other university procedures. Their guidance made my academic journey much smoother.",
    photo: "/reviews/parveen-angi-face.webp",
    cover: "/reviews/parveen-angi.webp",
    coverAlt: "Parveen Angi, M.A. Economics graduate",
  },
  {
    name: "Aman Setia",
    programme: "Online MBA (Business Analytics)",
    university: "cu-online",
    detail: "MBA graduate",
    rating: 5,
    text: "I chose MBA in Business Analytics because I wanted to build strong knowledge of business management and data analysis. College Universe, Fazilka, recommended Chandigarh University Online and guided me throughout the admission process. My overall learning experience was very good, and the programme helped me enhance my knowledge and skills. After successfully completing my degree, I feel proud and satisfied with my decision. Whenever I faced any difficulty related to LMS, assignments or university procedures, the College Universe, Fazilka team was always supportive and guided me towards the right solution. I am thankful for their continuous support throughout my academic journey.",
  },
  {
    name: "Rajdeep Singh",
    programme: "Online M.Sc. Mathematics",
    university: "cu-online",
    detail: "M.Sc. Mathematics graduate",
    rating: 5,
    photo: "/reviews/rajdeep-singh-face.webp",
    cover: "/reviews/rajdeep-singh.webp",
    coverAlt: "Rajdeep Singh, M.Sc. Mathematics graduate",
    text: "I chose M.Sc. Mathematics to gain advanced knowledge of mathematical concepts, analytical methods and problem-solving techniques. College Universe, Fazilka, recommended Chandigarh University Online and provided excellent guidance throughout my admission process. The programme helped me strengthen my subject knowledge, logical thinking and analytical abilities. After successfully completing my degree, I feel proud and satisfied with my academic achievement. I am equally thankful to the College Universe, Fazilka, team for supporting me whenever I faced difficulties related to assignments, examinations, LMS or university procedures. Their guidance made my entire learning journey easier and more comfortable.",
  },
  {
    name: "Akashdeep",
    programme: "Online MBA",
    university: "cu-online",
    detail: "MBA graduate",
    rating: 5,
    text: "I chose MBA Online to strengthen my management knowledge and develop my professional skills. College Universe, Fazilka, recommended Chandigarh University Online and made my admission process smooth and easy. The course provided a valuable learning experience and helped me understand different aspects of business management. After successfully completing my MBA, I feel proud of my achievement. The team at College Universe, Fazilka, also supported me whenever I faced difficulties with LMS, assignments or university procedures.",
  },
  {
    name: "Harish Kumar",
    programme: "Online M.A. English",
    university: "cu-online",
    detail: "M.A. English graduate",
    rating: 5,
    text: "I chose MA English to deepen my knowledge of English literature, language and communication. College Universe, Fazilka, recommended Chandigarh University Online and guided me throughout the admission process. My learning experience was enriching and helped me improve my understanding of literature, critical thinking and communication skills. After successfully completing my degree, I feel proud of this achievement. The team at College Universe, Fazilka, also provided continuous support whenever I faced difficulties related to assignments, examinations, LMS or university procedures. I am truly thankful for their guidance throughout my academic journey.",
  },
  {
    name: "Rishab",
    programme: "Online MBA",
    university: "cu-online",
    detail: "MBA graduate",
    rating: 5,
    text: "I was looking for a flexible MBA programme that would allow me to continue my other responsibilities along with my studies. On the recommendation of College Universe, Fazilka, I enrolled in Chandigarh University Online. My overall academic journey was smooth and informative. I gained useful knowledge of management concepts and successfully completed my degree. I truly appreciate the guidance and continuous support provided by College Universe throughout my studies.",
  },
  {
    name: "Smarth Wadhwa",
    programme: "Online MBA",
    university: "cu-online",
    detail: "MBA graduate",
    rating: 5,
    text: "Pursuing an MBA was an important step towards my personal and professional growth. College Universe, Fazilka, helped me choose Chandigarh University Online and guided me during admission. The programme improved my understanding of business strategies, leadership and management. I am happy to have completed my MBA successfully. Whenever I needed assistance regarding examinations, assignments or LMS, the College Universe team helped me with proper guidance.",
  },
  {
    name: "Preksha",
    programme: "Online MBA",
    university: "cu-online",
    detail: "MBA graduate",
    rating: 5,
    text: "Pursuing an MBA from Chandigarh University Online was a valuable decision for my academic and professional growth. I selected this programme to enhance my understanding of business operations, strategic planning and leadership. College Universe, Fazilka, guided me in choosing the right university and made my admission process hassle-free. Throughout my studies, I gained valuable management knowledge and developed a broader perspective towards business. After successfully completing my MBA, I feel proud of this milestone. I sincerely appreciate the continuous support of College Universe, Fazilka, especially whenever I needed assistance with academic queries, examinations, assignments or university-related procedures.",
  },
];
