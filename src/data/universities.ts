import type { CollegeInput } from "./colleges";
import type { Fees } from "./courses";

/**
 * Partner universities with fee structures taken from the fee sheets supplied
 * by the client. Amounts are in INR. `recognition` text is copied from the
 * same sheets. Update here whenever a university revises its fees.
 */

/** semester, annual, lump sum — and optional Early Bird Discount (EBD) amounts */
const fee = (semester: number, annual: number, total: number, ebd?: [number, number, number]): Fees => ({
  semester,
  annual,
  total,
  ...(ebd ? { ebd: { semester: ebd[0], annual: ebd[1], total: ebd[2] } } : {}),
});

const standardCharges = [
  { label: "Registration Fee (Non-Refundable)", value: "₹1,000" },
  { label: "Examination Fee (Per Semester)", value: "₹1,500" },
  { label: "Convocation Fees", value: "As per university norms" },
];

export const universityData: CollegeInput[] = [
  {
    slug: "lpu-online",
    campus: [
      {
        "src": "/campus/lpu-online/2.webp",
        "alt": "Landscaped campus, Lovely Professional University",
        "credit": "Photo: Shalintripathi / Wikimedia Commons, CC BY-SA 3.0 (resized)",
        "creditUrl": "https://commons.wikimedia.org/wiki/File:Lovely_Professional_University,_Jalandhar-Delhi_G.T._Road_(NH-1),_Phagwara,_Punjab_(INDIA).jpg"
      },
      {
        "src": "/campus/lpu-online/1.webp",
        "alt": "Admission block, Lovely Professional University",
        "credit": "Photo: Tanya2016 / Wikimedia Commons, CC BY-SA 4.0 (resized)",
        "creditUrl": "https://commons.wikimedia.org/wiki/File:Admission-block-copy.jpg"
      },
      {
        "src": "/campus/lpu-online/3.webp",
        "alt": "Students on the LPU campus grounds",
        "credit": "Photo: Naveen Jalli / Wikimedia Commons, CC BY-SA 4.0 (resized)",
        "creditUrl": "https://commons.wikimedia.org/wiki/File:LPU_punjab.jpg"
      }
    ],
    logo: "/logos/universities/lpu-online.svg",
    hero: "/campus/lpu-online/1.webp",
    name: "LPU Online – Lovely Professional University",
    shortName: "LPU Online",
    monogram: "LPU",
    type: "University",
    mode: "Online",
    city: "Phagwara",
    state: "Punjab",
    featured: true,
    recognition: "Entitled by UGC",
    image: "1637589308599-3478cc55510d",
    brandColor: "#C2410C",
    tagline: "UGC-entitled online degrees from one of India's top-ranked universities, with exams you can take from home.",
    intro:
      "Study an online MBA, MCA, BBA, BCA, M.Com or M.A. from Lovely Professional University — graded A++ by NAAC, with AICTE-approved MBA and MCA programmes and proctored exams you can write from home.",
    overview: [
      "LPU Online is the online-learning arm of Lovely Professional University, Phagwara, which started offering programmes in online mode in November 2021. Its degrees are entitled by UGC-DEB, and the online MBA and MCA are also approved by AICTE.",
      "Everything happens on the LPU Online LMS: live virtual classes on a fixed timetable, e-books, recorded lectures and presentations, graded assignments, your digital ID card and your exam date sheet — open round the clock on the web and on a mobile app.",
      "Alongside the syllabus, learners attend masterclasses and guest lectures by industry experts, and the Professional Enhancement Programme (PEP) runs employability workshops ahead of the university's placement and internship drives."
    ],
    history:
      "Lovely Professional University holds NAAC's highest grade, A++ (3.68 out of 4), is a UGC Category-1 university with graded autonomy and Section 12B status, and is ranked 31st among Indian universities by NIRF. A degree earned online is treated at par with LPU's regular degrees and is recognised by World Education Services (WES) for higher studies in Canada and the USA.",
    highlights: [
      "NAAC A++ — the highest grade (3.68 / 4)",
      "NIRF rank 31 among Indian universities",
      "AICTE-approved online MBA and MCA",
      "WES-recognised degree for Canada & USA",
      "Proctored exams online — even on a smartphone",
      "Live virtual classes + 24×7 LMS mobile app"
    ],
    whyCards: [
      {
        "title": "Ranked & accredited",
        "text": "NAAC A++, NIRF rank 31 and UGC Category-1 status — and the online degree is treated at par with LPU's campus degree."
      },
      {
        "title": "Exams without travel",
        "text": "End-term exams are AI-proctored on the LMS, last about two hours and can be written on a laptop or a smartphone."
      },
      {
        "title": "Placement drives & PEP",
        "text": "Regular placement and internship drives, plus Professional Enhancement Programme workshops that sharpen job skills."
      },
      {
        "title": "Learn from industry",
        "text": "Masterclasses and guest lectures by working professionals bring current industry practice into every programme."
      }
    ],
    admission: {
      "process": [
        {
          "title": "Generate your DEB-ID",
          "text": "UGC requires every online learner to create a DEB-ID from their ABC ID before enrolling — our team walks you through it."
        },
        {
          "title": "Register for a programme",
          "text": "Fill in LPU Online's registration form with your details and the programme you want to join."
        },
        {
          "title": "Upload documents",
          "text": "Submit your mark sheets and ID proof; LPU checks your eligibility and verifies every document."
        },
        {
          "title": "Receive LMS access",
          "text": "After provisional registration, your LMS login arrives by email and you can start attending classes."
        }
      ],
      "eligibility": [
        "UG programmes (BBA, BCA, BA): Class 12 pass from a recognised board.",
        "PG programmes: a bachelor's degree from a recognised university; MCA and some M.Sc/M.A. options need specific subjects.",
        "A valid DEB-ID (created from your ABC ID) is mandatory for every LPU Online admission."
      ],
      "important": [
        "Without a valid DEB-ID, LPU cannot grant admission to an online programme.",
        "Marks are split 70% end-term exam and 30% continuous assessment (graded assignments on the LMS).",
        "End-term and re-appear exams are generally held in June and December.",
        "Confirm the latest fee and session dates with LPU before making any payment."
      ]
    },
    faqs: [
      {
        "q": "Is an LPU Online degree valid for government jobs?",
        "a": "Yes. LPU states that its online degrees are treated at par with regular-mode degrees, so they are valid for central and state government jobs, private-sector roles and higher studies, including a Ph.D."
      },
      {
        "q": "Do I have to visit an exam centre?",
        "a": "No. All exams for LPU's online programmes are held online on the LPU Online LMS with live proctoring and AI monitoring. You can appear from home using a laptop, desktop or smartphone."
      },
      {
        "q": "Can I go abroad for further studies with this degree?",
        "a": "LPU Online degrees are recognised by World Education Services (WES), the body that evaluates Indian qualifications for study in Canada and the USA."
      },
      {
        "q": "How are LPU Online fees paid?",
        "a": "Programme-wise fees are listed in the Fee Structure section, with semester, annual and one-time payment options. Registration and examination charges appear below the fee table."
      }
    ],
    courses: [
      { id: "bba", fees: fee(20400, 40800, 122400) },
      { id: "ba", fees: fee(16400, 32800, 98400) },
      { id: "bca", fees: fee(20400, 40800, 122400) },
      { id: "dba", fees: fee(20400, 40800, 40800) },
      { id: "dca", fees: fee(20400, 40800, 40800) },
      { id: "mba", fees: fee(40400, 80800, 161600) },
      { id: "mca", fees: fee(32400, 64800, 129600) },
      { id: "mcom", fees: fee(20400, 40800, 81600) },
      { id: "ma-english", fees: fee(16400, 32800, 65600) },
      { id: "ma-history", fees: fee(16400, 32800, 65600) },
      { id: "msc-data-science", fees: fee(32400, 64800, 129600) },
      { id: "msc-maths", fees: fee(20400, 40800, 81600) },
      { id: "ma-economics", fees: fee(20400, 40800, 81600) },
      { id: "ma-polsci", fees: fee(16400, 32800, 65600) },
    ],
    adminCharges: standardCharges,
  },
  {
    slug: "guru-kashi-university",
    cover: "/campus/guru-kashi-university/cover.webp",
    campus: [
      { src: "/campus/guru-kashi-university/aerial-hq.webp", alt: "Aerial view of the Guru Kashi University campus and Admin Block", credit: "Photo: Guru Kashi University" },
      {
        "src": "/campus/guru-kashi-university/2.webp",
        "alt": "Students at a campus building, Guru Kashi University",
        "credit": "Photo: Guru Kashi University"
      },
      {
        "src": "/campus/guru-kashi-university/1.webp",
        "alt": "Aerial view of the Guru Kashi University campus",
        "credit": "Photo: Guru Kashi University"
      },
      {
        "src": "/campus/guru-kashi-university/3.webp",
        "alt": "Lecture hall, Guru Kashi University",
        "credit": "Photo: Guru Kashi University"
      },
      {
        "src": "/campus/guru-kashi-university/4.webp",
        "alt": "Cultural festival on campus, Guru Kashi University",
        "credit": "Photo: Guru Kashi University"
      }
    ],
    logo: "/img/logos/universities/guru-kashi-logo-clear-640.webp",
    hero: "/campus/guru-kashi-university/aerial-hq.webp",
    mode: "Online",
    name: "GKU Online – Guru Kashi University",
    shortName: "GKU Online",
    monogram: "GKU",
    type: "University",
    city: "Talwandi Sabo, Bathinda",
    state: "Punjab",
    featured: true,
    recognition: "NAAC A++ Accredited",
    image: "1427504494785-3a9ca7044f45",
    brandColor: "#1E3A6E",
    tagline: "UGC-entitled online degrees and diplomas from Guru Kashi University, a NAAC A++ university in Talwandi Sabo.",
    intro:
      "From an online BA starting at ₹7,200 a semester to an MBA or MCA, GKU Online brings Guru Kashi University's NAAC A++ teaching to learners wherever they live.",
    overview: [
      "GKU Online is the online wing of Guru Kashi University, Talwandi Sabo (Bathinda). Its programmes are entitled by UGC and, as the university puts it, carry the same credibility as its on-campus courses.",
      "The catalogue is particularly strong in the humanities — M.A. in English, Hindi, History, Economics, Sociology and Political Science, plus a Master of Library Science — alongside BBA, BCA, MBA, MCA and M.Com. Nine one-year diplomas cover digital marketing, human resources, journalism, front office, library science, early-childhood education and more.",
      "Assessment strikes a balance between continuous assignments and final exams, which are held online under GKU's proctored-examination guidelines. E-learning material is prepared and kept up to date by named GKU faculty."
    ],
    history:
      "Guru Kashi University was established in 2011 under Punjab Act No. 37 of 2011, building on the Balaji Education Trust, which has run colleges in the region since 1997. Today the university offers more than 200 programmes on a campus of over 100 acres, welcomes students from several countries and holds NAAC's A++ grade.",
    highlights: [
      "NAAC A++ accredited university",
      "UGC-entitled online programmes",
      "Online BA from ₹7,200 per semester",
      "Six M.A. specialisations in the humanities",
      "Nine one-year diplomas, from digital marketing to library science",
      "Proctored online exams — no travel needed",
      "Education legacy since 1997"
    ],
    whyCards: [
      {
        "title": "A++ quality, online",
        "text": "NAAC A++ accreditation and UGC entitlement, with study material written and updated by GKU's own faculty."
      },
      {
        "title": "Low starting fees",
        "text": "The online BA begins at ₹7,200 a semester and diplomas at ₹7,500 — easy to manage alongside a job."
      },
      {
        "title": "Humanities & teaching",
        "text": "Six M.A. subjects, library science and early-childhood education open doors to teaching, administration and research."
      },
      {
        "title": "Learner success stories",
        "text": "GKU Online alumni report promotions at work and new teaching jobs after finishing their online degrees."
      }
    ],
    admission: {
      "process": [
        {
          "title": "Shortlist a course",
          "text": "Browse GKU Online's degrees and diplomas and note the eligibility for the one you like."
        },
        {
          "title": "Free counselling",
          "text": "Our counsellor reviews your documents, explains the fee and helps you apply for the January 2027 session."
        },
        {
          "title": "Apply via the official portal",
          "text": "Apply only through GKU's authorised website — the university has warned that gkudde.in is not its official site."
        },
        {
          "title": "Pay & start learning",
          "text": "Pay the first-semester fee; after verification you are enrolled and can open your e-learning material."
        }
      ],
      "eligibility": [
        "Bachelor's degrees and diplomas: Class 12 pass from a recognised board.",
        "Master's degrees: graduation from a recognised university; some M.A. subjects expect the same subject at UG level.",
        "Percentage requirements differ by course — our counsellor confirms them for your marks."
      ],
      "important": [
        "Apply and pay only through Guru Kashi University's authorised channels.",
        "Exams are conducted online and follow GKU's guidelines for proctored examinations.",
        "Annual and lump-sum amounts shown here are worked out from the published semester fee."
      ]
    },
    faqs: [
      {
        "q": "Are GKU Online programmes UGC-approved?",
        "a": "Yes. GKU Online's programmes are UGC-entitled, and the university says they carry the same credibility as its on-campus degrees."
      },
      {
        "q": "Which is the most affordable programme?",
        "a": "The online BA starts at ₹7,200 per semester, and the one-year diplomas start at ₹7,500 per semester. See the Fee Structure section for every course."
      },
      {
        "q": "Which website is GKU's official online portal?",
        "a": "Apply through Guru Kashi University's authorised online website. GKU has publicly stated that gkudde.in is not its authorised website, so avoid paying there."
      },
      {
        "q": "How are exams conducted?",
        "a": "Exams are held online and monitored as per GKU's proctored-examination guidelines, so you don't need to travel to Talwandi Sabo."
      },
      {
        "q": "Where is Guru Kashi University located?",
        "a": "The university's campus is at Talwandi Sabo in Bathinda district, Punjab, and spreads over more than 100 acres."
      }
    ],
    // Semester fees from the client's fee sheet for the January 2027 session (all 22 programmes). Annual = 2 semesters; lump sum = all semesters.
    courses: [
      { id: "bba", fees: fee(12800, 25600, 76800) },
      { id: "ba", fees: fee(7200, 14400, 43200) },
      { id: "bca", fees: fee(12800, 25600, 76800) },
      { id: "dba", fees: fee(9500, 19000, 19000) },
      { id: "dca", fees: fee(9500, 19000, 19000) },
      { id: "decce", fees: fee(7500, 15000, 15000) },
      { id: "mba", fees: fee(25000, 50000, 100000) },
      { id: "mca", fees: fee(22500, 45000, 90000) },
      { id: "mcom", name: "Master of Commerce (Finance & Taxation Management)", specialisations: ["Finance & Taxation Management"], fees: fee(12000, 24000, 48000) },
      { id: "ma-english", fees: fee(10000, 20000, 40000) },
      { id: "ma-history", fees: fee(10000, 20000, 40000) },
      { id: "ma-sociology", fees: fee(10000, 20000, 40000) },
      { id: "ma-hindi", fees: fee(10000, 20000, 40000) },
      { id: "ma-economics", fees: fee(10000, 20000, 40000) },
      { id: "ma-polsci", fees: fee(10000, 20000, 40000) },
      { id: "mlib", duration: "1 year", fees: fee(10000, 20000, 20000) },
      { id: "dlib", fees: fee(9500, 19000, 19000) },
      { id: "diploma-journalism", fees: fee(9500, 19000, 19000) },
      { id: "diploma-gda", fees: fee(9500, 19000, 19000) },
      { id: "diploma-hrm", fees: fee(9500, 19000, 19000) },
      { id: "diploma-front-office", fees: fee(9500, 19000, 19000) },
      { id: "diploma-digital-marketing", fees: fee(9500, 19000, 19000) },
    ],
    feeSession: "January 2027",
    chargesFor: "UG, PG & Diploma",
    adminCharges: [
      { label: "Application Fee (One Time)", value: "₹500" },
      { label: "Examination Fee (Per Semester)", value: "₹2,000" },
      { label: "Convocation Fees", value: "As per university norms" },
    ],
    feeNotes: [
      "Semester fees are for the January 2027 academic session. Annual and lump-sum amounts are calculated from the semester fee.",
      "The one-time application fee and the examination fee for each semester are listed separately from the semester fee — confirm the final amount with our counsellor before payment.",
    ],
  },
  {
    slug: "cu-online",
    campus: [
      { src: "/campus/cu-online/gate-1.webp", alt: "Main gate, Chandigarh University campus" },
      { src: "/campus/cu-online/gate-2.webp", alt: "Chandigarh University gate from the road" },
      { src: "/campus/cu-online/flags.webp", alt: "International flags across the Chandigarh University campus" },
      {
        "src": "/campus/cu-online/1.webp",
        "alt": "Main Block, Chandigarh University campus",
        "credit": "Photo: Navyison / Wikimedia Commons, CC BY-SA 4.0 (resized)",
        "creditUrl": "https://commons.wikimedia.org/wiki/File:Main_Block_Chandigarh_University.jpg"
      },
      {
        "src": "/campus/cu-online/2.webp",
        "alt": "Block 1, Chandigarh University",
        "credit": "Photo: Navyison / Wikimedia Commons, CC BY-SA 4.0 (resized)",
        "creditUrl": "https://commons.wikimedia.org/wiki/File:Block_1_of_Chandigarh_University.jpg"
      },
      {
        "src": "/campus/cu-online/3.webp",
        "alt": "South Campus, Chandigarh University",
        "credit": "Photo: Navyison / Wikimedia Commons, CC BY-SA 4.0 (resized)",
        "creditUrl": "https://commons.wikimedia.org/wiki/File:South_Campus_Chandigarh_University.jpg"
      },
      {
        "src": "/campus/cu-online/4.webp",
        "alt": "Block 1 and campus lawns, Chandigarh University",
        "credit": "Photo: Navyison / Wikimedia Commons, CC BY-SA 4.0 (resized)",
        "creditUrl": "https://commons.wikimedia.org/wiki/File:Block_1_of_Chandigarh_University_Punjab.jpg"
      }
    ],
    logo: "/logos/universities/cu-online-clear.webp",
    hero: "/campus/cu-online/gate-hero.webp",
    heroSide: true,
    name: "CU Online – Chandigarh University",
    shortName: "CU Online",
    monogram: "CU",
    type: "University",
    mode: "Online",
    city: "Mohali",
    state: "Punjab",
    featured: true,
    image: "1675664535418-959dd68004fd",
    brandColor: "#B91C1C",
    tagline: "Online degrees from Chandigarh University, with early bird fee discounts.",
    feesFrom: 19875,
    highlights: [
      "Harvard certified modules",
      "No cost EMI plan available",
      "300+ hiring partners",
      "Up to 25% assured scholarship",
      "Book your seat by paying ₹10,000",
      "100% placement assistance",
      "On-demand examination",
      "24/7 AI learner support",
      "Jai Jawan Scholarship: up to 35% off tuition for defence personnel",
    ],
    intro:
      "Online UG and PG programmes from Chandigarh University, including Microsoft-certified BBA, BCA and MCA options, with Early Bird Discount (EBD) on fees.",
    overview: [
      "CU Online offers online programmes from Chandigarh University, Punjab — including BBA, BCA, MBA, MCA, M.Sc Data Science and journalism programmes, plus Microsoft and PwC certification tracks.",
      "Fees are listed both without and with Early Bird Discount (EBD). Send an enquiry and our counsellors will confirm the discount available on your admission date.",
    ],
    courses: [
      { id: "bba", fees: fee(30833, 61666, 184998, [23125, 46250, 138749]) },
      { id: "bba-microsoft", fees: fee(35000, 70000, 210000, [26250, 52500, 157500]) },
      { id: "ba-jmc", fees: fee(30667, 61334, 184002, [23000, 46001, 138002]) },
      { id: "bca", fees: fee(31000, 62000, 186000, [23250, 46500, 139500]) },
      { id: "bca-microsoft", fees: fee(33333, 66666, 199998, [25000, 50000, 149999]) },
      { id: "mba", fees: fee(58375, 116750, 233500, [43781, 87563, 175125]) },
      { id: "ma-jmc", fees: fee(38250, 76500, 153000, [28688, 57375, 114750]) },
      { id: "mca", fees: fee(43750, 87500, 175000, [32813, 65625, 131250]) },
      { id: "mca-microsoft", fees: fee(43750, 87500, 175000, [39375, 78750, 157500]) },
      { id: "msc-data-science", fees: fee(42500, 85000, 170000, [31875, 63750, 127500]) },
      { id: "ma-english", fees: fee(26250, 52500, 105000, [19688, 39375, 78750]) },
      { id: "ma-economics", fees: fee(26250, 52500, 105000, [19688, 39375, 78750]) },
      { id: "msc-maths", fees: fee(26500, 53000, 106000, [19875, 39750, 79500]) },
      // Fee sheet shows the annual fee as 11,900 — corrected to 1,19,000 (2 × 59,500 semester fee).
      { id: "mba-capm-pwc", fees: fee(59500, 119000, 238000, [47600, 95200, 190400]) },
    ],
    adminCharges: [
      { label: "Registration Fee (Non-Refundable)", value: "₹1,000" },
      { label: "One-Time Examination Fee", value: "Free" },
      { label: "Re-Appear Examination Fee", value: "₹600 per paper" },
      { label: "Assignments Fee (Same Semester)", value: "Free" },
      { label: "Late Submission of Assignments (Next Semester)", value: "₹200 per paper" },
      { label: "Convocation Fees", value: "₹1,700 | ₹400 (security deposit, refundable)" },
      { label: "Degree Postage Charges", value: "₹200 (domestic), ₹5,000 (international)" },
      { label: "Carrier Services (Optional)", value: "₹4,000 + GST" },
    ],
    extraFaqs: [
      {
        q: "Is there a scholarship for defence personnel?",
        a: "Yes. The Jai Jawan Scholarship gives up to 35% off the tuition fee on online UG and PG programmes. It is for serving and retired personnel of the Army, Navy, Air Force, Coast Guard and paramilitary forces such as the CRPF and BSF, and for families of martyred personnel. You upload proof of service when you apply. Our counsellor can confirm the current terms.",
      },
    ],
    feeNotes: [
      "Fee deposit @ 25% EBD — valid for the first 30 days.*",
      "Fee deposit @ 15% EBD — applicable after 30 days.*",
      "Fee deposit @ 0% EBD — applicable after 60 days.*",
      "EBD reduction also applies to the subsequent semester / annual fee.",
    ],
  },
  {
    slug: "dbu-online",
    campus: [
      {
        "src": "/campus/dbu-online/1.webp",
        "alt": "Main building, Desh Bhagat University",
        "credit": "Photo: Desh Bhagat University"
      },
      {
        "src": "/campus/dbu-online/2.webp",
        "alt": "Campus lawns, Desh Bhagat University",
        "credit": "Photo: Desh Bhagat University"
      },
      {
        "src": "/campus/dbu-online/3.webp",
        "alt": "Academic block, Desh Bhagat University",
        "credit": "Photo: Desh Bhagat University"
      },
      {
        "src": "/campus/dbu-online/4.webp",
        "alt": "Campus view, Desh Bhagat University",
        "credit": "Photo: Desh Bhagat University"
      }
    ],
    logo: "/img/logos/universities/dbu-online-logo-clear-640.webp",
    hero: "/campus/dbu-online/4.webp",
    name: "DBU Online – Desh Bhagat University",
    shortName: "DBU Online",
    monogram: "DBU",
    type: "University",
    mode: "Online",
    city: "Mandi Gobindgarh",
    state: "Punjab",
    featured: true,
    recognition: "UGC Entitled Degree",
    image: "1558023598-0afa967eac90",
    brandColor: "#1D4F91",
    tagline: "Pocket-friendly, UGC-entitled online degrees from a NAAC A+ university in Mandi Gobindgarh.",
    intro:
      "Earn an online BBA, B.Com, MBA, MCA, M.Com or M.A. from Desh Bhagat University — reserve your seat for ₹10,000 and pay the rest by semester, by year or in no-cost EMIs.",
    overview: [
      "DBU Online is run by the Centre for Distance and Online Education (CDOE) at Desh Bhagat University, Mandi Gobindgarh. The university is accredited A+ by NAAC, and its online degrees are UGC-entitled and equivalent to the degrees it awards on campus.",
      "The format suits people who already work: a learning management system you can open whenever you like, live sessions with industry experts, learner support around the clock, and an on-demand examination facility that lets you sit a paper when you feel prepared.",
      "Students also get expert-led skill workshops, networking events with industry leaders, lifelong alumni benefits and the chance to spend a full week on the Mandi Gobindgarh campus."
    ],
    history:
      "Desh Bhagat University was established under the Punjab Government's Desh Bhagat University Act and is an initiative of the S. Lal Singh Memorial Educational Trust, named after freedom fighter S. Lal Singh Ji. It teaches across engineering, management, healthcare, law, agriculture, media and many other fields, and its online programmes aim especially at learners — including those in rural areas — who cannot attend regular classes.",
    highlights: [
      "NAAC A+ accredited university",
      "UGC-entitled degree, equal to DBU's campus degree",
      "Reserve a seat with just ₹10,000",
      "No-cost EMI, yearly or semester-wise payment",
      "Sit exams on demand, when you're ready",
      "Round-the-clock learner support",
      "One-week campus immersion at Mandi Gobindgarh"
    ],
    whyCards: [
      {
        "title": "Easy on the pocket",
        "text": "Affordable semester fees, plus scholarships, discounts and no-cost EMI so you can spread the cost."
      },
      {
        "title": "Exams on your schedule",
        "text": "The on-demand examination facility lets you choose when to take a paper instead of waiting for a fixed date sheet."
      },
      {
        "title": "Industry connect",
        "text": "Live interactive sessions with industry leaders, expert-led workshops and networking events through the programme."
      },
      {
        "title": "Placement assistance",
        "text": "Internship and job opportunities through DBU's industry partnerships, with help on career planning and job search."
      }
    ],
    admission: {
      "process": [
        {
          "title": "Choose a programme",
          "text": "Pick from DBU Online's UG and PG programmes and check the eligibility listed against each course."
        },
        {
          "title": "Speak to a counsellor",
          "text": "We confirm your eligibility, fee plan and the open intake — admissions are running for the January 2027 session."
        },
        {
          "title": "Book your seat",
          "text": "Pay ₹10,000 to reserve your seat; clear the balance per semester, per year or through no-cost EMI."
        },
        {
          "title": "Verification & enrolment",
          "text": "Submit your documents and DEB-ID; once DBU verifies them, your enrolment and LMS access are activated."
        }
      ],
      "eligibility": [
        "BBA: 10+2 in any stream from a recognised board.",
        "B.Com and other UG programmes: 10+2 with 45% marks (40% for reserved categories).",
        "MBA, M.Com and M.A.: a bachelor's degree with at least 45% marks (in the relevant subject where required).",
        "MCA: BCA / B.Sc (CS), or any graduation with Mathematics at 10+2 or degree level — a bridge course may apply."
      ],
      "important": [
        "Deposit fees only into Desh Bhagat University's official bank account — payments made to any other account are the student's own risk.",
        "Evaluation combines continuous assessment with an end-term exam, or a practical / project for project-based courses.",
        "Last dates are sometimes extended; confirm the current deadline with our counsellor before applying."
      ]
    },
    faqs: [
      {
        "q": "Is a DBU Online degree recognised?",
        "a": "Yes. DBU Online degrees are UGC-entitled and, according to the university, equivalent to its on-campus degrees and accepted in India and abroad."
      },
      {
        "q": "What does on-demand examination mean?",
        "a": "Instead of a single fixed exam date, DBU lets you schedule your examination when you feel ready, within the university's rules for your programme."
      },
      {
        "q": "How much do I pay to confirm admission?",
        "a": "You can book your seat by paying ₹10,000. The remaining fee can be paid semester-wise, annually or through a no-cost EMI plan."
      },
      {
        "q": "Can online students visit the campus?",
        "a": "Yes. DBU Online offers a one-week campus immersion at Mandi Gobindgarh where you can meet faculty, classmates and alumni."
      },
      {
        "q": "Who runs DBU Online?",
        "a": "DBU Online programmes are managed by Desh Bhagat University's Centre for Distance and Online Education (CDOE)."
      }
    ],
    courses: [
      { id: "bba", fees: fee(19000, 38000, 114000) },
      { id: "ba", fees: fee(11000, 22000, 66000) },
      { id: "bcom", fees: fee(13000, 26000, 78000) },
      { id: "mba", fees: fee(30000, 60000, 120000) },
      { id: "ma-jmc", fees: fee(12000, 24000, 48000) },
      { id: "mca", fees: fee(22000, 44000, 88000) },
      { id: "mcom", fees: fee(16000, 32000, 64000) },
      { id: "mlib", fees: fee(12000, 24000, 48000) },
      { id: "ma-english", fees: fee(12000, 24000, 48000) },
      { id: "ma-history", fees: fee(12000, 24000, 48000) },
      { id: "ma-polsci", fees: fee(12000, 24000, 48000) },
    ],
    adminCharges: [
      { label: "Registration Fee (Non-Refundable)", value: "₹1,000" },
      { label: "Examination Fee", value: "₹1,500" },
      { label: "Convocation Fees", value: "As per university norms" },
    ],
  },
];
