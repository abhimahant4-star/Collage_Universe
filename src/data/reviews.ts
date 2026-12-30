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
  /** Slug of the university the student joined next — its logo is shown beside the first */
  nextUniversity?: string;
  /** City or job, optional */
  detail?: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  photo?: string;
  /** Full photo of the student (portrait), shown large on the card */
  cover?: string;
  coverAlt?: string;
  /** Small gold badge on the photo */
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
    name: "Sukhdev Handa",
    programme: "Online M.A. English",
    university: "cu-online",
    detail: "M.A. English postgraduate",
    rating: 5,
    cover: "/reviews/sukhdev-handa.webp",
    coverAlt: "Sukhdev Handa, M.A. English postgraduate",
    text: "My journey with Chandigarh University Online began in January 2024 through College Universe, and completing my MA in English has been a truly wonderful experience.\n\nI am extremely satisfied with the quality of education, flexibility, and overall academic support provided by Chandigarh University Online. I would especially appreciate College Universe for their constant guidance, cooperation, and assistance throughout my journey. Their team has always been supportive, approachable, and helpful whenever needed.\n\nI am genuinely grateful to both Chandigarh University Online and College Universe for making my educational journey smooth, memorable, and successful. Highly recommended!",
  },
  {
    name: "Ranju Bala",
    programme: "Online M.Sc. Mathematics",
    university: "cu-online",
    detail: "M.Sc. Mathematics postgraduate",
    rating: 5,
    cover: "/reviews/ranju-bala.webp",
    coverAlt: "Ranju Bala, M.Sc. Mathematics postgraduate",
    text: "Completing my M.Sc. in Mathematics from Chandigarh University Online has been a significant milestone in my academic journey. Since beginning this journey in July 2024, my experience with the university and College Universe has been truly positive and rewarding.\n\nChandigarh University Online provided me with the flexibility and learning opportunities to achieve my educational goals. I would particularly like to appreciate College Universe for its exceptional guidance and continuous support. Their team was always helpful, responsive, and committed to assisting me whenever I needed guidance.\n\nI truly value the role both institutions played in making this journey smooth and successful. It has been a wonderful experience, and I would happily recommend Chandigarh University Online and College Universe to aspiring students.",
  },
  {
    name: "Veena Rani",
    programme: "Online M.A. History",
    university: "dbu-online",
    detail: "Government teacher, studying M.A. History",
    rating: 5,
    cover: "/reviews/veena-rani.webp",
    coverAlt: "Veena Rani, government teacher and M.A. History student",
    text: "I am Veena Rani, a Government Teacher, currently pursuing M.A. in History from Desh Bhagat University Online. My journey started in July 2025 through College Universe, and it has been a wonderful experience.\n\nManaging my teaching profession alongside higher education has become much easier with the flexibility of online learning. College Universe has provided excellent guidance and continuous support throughout the admission process and beyond.\n\nI truly appreciate their professional approach and commitment towards students. It is a wonderful feeling to continue growing academically without compromising my professional responsibilities. Highly grateful to College Universe and Desh Bhagat University!",
  },
  {
    name: "Aman Setia",
    programme: "Online MBA (Business Analytics)",
    university: "cu-online",
    detail: "MBA graduate",
    rating: 5,
    cover: "/reviews/aman-setia.webp",
    coverAlt: "Aman Setia, MBA graduate",
    text: "I chose MBA in Business Analytics because I wanted to build strong knowledge of business management and data analysis. College Universe, Fazilka, recommended Chandigarh University Online and guided me throughout the admission process. My overall learning experience was very good, and the programme helped me enhance my knowledge and skills. After successfully completing my degree, I feel proud and satisfied with my decision. Whenever I faced any difficulty related to LMS, assignments or university procedures, the College Universe, Fazilka team was always supportive and guided me towards the right solution. I am thankful for their continuous support throughout my academic journey.",
  },
  {
    name: "Rajdeep Singh",
    programme: "M.Sc. Mathematics, now M.Com.",
    university: "cu-online",
    nextUniversity: "dbu-online",
    detail: "M.Sc. Mathematics graduate, now studying M.Com.",
    rating: 5,
    photo: "/reviews/rajdeep-singh-face.webp",
    cover: "/reviews/rajdeep-singh.webp",
    coverAlt: "Rajdeep Singh, M.Sc. Mathematics graduate",
    text: "I am Rajdeep Singh, and I successfully completed my M.Sc. in Mathematics from Chandigarh University Online in July 2026. My entire admission and academic journey was supported by College Universe, whose professional guidance and timely assistance made the experience truly smooth and rewarding.\n\nThe level of support and trust I experienced with College Universe was so impressive that, after completing my M.Sc., I chose their guidance once again and have now enrolled in M.Com. at Desh Bhagat University.\n\nFor me, this reflects the confidence I have developed in their services. I sincerely appreciate College Universe for being a reliable educational guidance partner and Chandigarh University Online for providing a valuable learning experience.",
  },
  {
    name: "Akashdeep",
    programme: "Online MBA",
    university: "cu-online",
    detail: "MBA graduate",
    rating: 5,
    cover: "/reviews/akashdeep.webp",
    coverAlt: "Akashdeep, MBA graduate",
    text: "I chose MBA Online to strengthen my management knowledge and develop my professional skills. College Universe, Fazilka, recommended Chandigarh University Online and made my admission process smooth and easy. The course provided a valuable learning experience and helped me understand different aspects of business management. After successfully completing my MBA, I feel proud of my achievement. The team at College Universe, Fazilka, also supported me whenever I faced difficulties with LMS, assignments or university procedures.",
  },
  {
    name: "Harish Kumar",
    programme: "Online M.A. English",
    university: "cu-online",
    detail: "M.A. English graduate",
    rating: 5,
    cover: "/reviews/harish-kumar.webp",
    coverAlt: "Harish Kumar, M.A. English graduate",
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
    name: "Samarth Wadhwa",
    programme: "Online MBA",
    university: "cu-online",
    detail: "MBA graduate",
    rating: 5,
    cover: "/reviews/samarth-wadhwa.webp",
    coverAlt: "Samarth Wadhwa, MBA graduate",
    text: "Pursuing an MBA was an important step towards my personal and professional growth. College Universe, Fazilka, helped me choose Chandigarh University Online and guided me during admission. The programme improved my understanding of business strategies, leadership and management. I am happy to have completed my MBA successfully. Whenever I needed assistance regarding examinations, assignments or LMS, the College Universe team helped me with proper guidance.",
  },
  {
    name: "Preksha",
    programme: "Online MBA",
    university: "cu-online",
    detail: "MBA graduate",
    rating: 5,
    cover: "/reviews/preksha.webp",
    coverAlt: "Preksha, MBA graduate",
    text: "Pursuing an MBA from Chandigarh University Online was a valuable decision for my academic and professional growth. I selected this programme to enhance my understanding of business operations, strategic planning and leadership. College Universe, Fazilka, guided me in choosing the right university and made my admission process hassle-free. Throughout my studies, I gained valuable management knowledge and developed a broader perspective towards business. After successfully completing my MBA, I feel proud of this milestone. I sincerely appreciate the continuous support of College Universe, Fazilka, especially whenever I needed assistance with academic queries, examinations, assignments or university-related procedures.",
  },
];
