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
    tagline: "Online UG, PG and diploma programmes from Lovely Professional University.",
    intro:
      "Online undergraduate, postgraduate and diploma programmes from Lovely Professional University, with semester, annual and lump-sum fee options.",
    overview: [
      "LPU Online offers online degree and diploma programmes from Lovely Professional University, Punjab. Programmes cover management, computer applications, commerce, arts and science.",
      "Compare programmes and fees below, then send an enquiry — our counsellors will help you with eligibility, documents and the application process.",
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
    logo: "/logos/universities/guru-kashi-university.webp",
    name: "Guru Kashi University",
    shortName: "Guru Kashi University",
    monogram: "GKU",
    type: "University",
    city: "Talwandi Sabo, Bathinda",
    state: "Punjab",
    featured: true,
    recognition: "NAAC A++ Accredited",
    image: "1427504494785-3a9ca7044f45",
    brandColor: "#1E3A6E",
    tagline: "Undergraduate, postgraduate and diploma programmes from Guru Kashi University.",
    intro:
      "Guru Kashi University offers undergraduate, diploma and postgraduate programmes in management, computer applications, commerce, arts and education.",
    overview: [
      "Guru Kashi University, Talwandi Sabo (Punjab), offers a range of UG, PG and one-year diploma programmes, including BBA, BCA, MBA, MCA and several M.A. programmes.",
      "Fees start from ₹7,200 per semester for the online BA. Send an enquiry and our counsellors will help you with eligibility and the admission process.",
    ],
    // Semester fees from gkuonline.in (Dec 2026). Annual = 2 semesters; lump sum = all semesters.
    courses: [
      { id: "bba", fees: fee(12800, 25600, 76800) },
      { id: "ba", fees: fee(7200, 14400, 43200) },
      { id: "bca", fees: fee(12800, 25600, 76800) },
      { id: "dba", fees: fee(9500, 19000, 19000) },
      { id: "dca", fees: fee(9500, 19000, 19000) },
      { id: "decce", fees: fee(7500, 15000, 15000) },
      { id: "mba", fees: fee(25000, 50000, 100000) },
      { id: "mca", fees: fee(22500, 45000, 90000) },
      { id: "mcom", fees: fee(12000, 24000, 48000) },
      { id: "ma-english", fees: fee(10000, 20000, 40000) },
      { id: "ma-history", fees: fee(10000, 20000, 40000) },
      { id: "ma-sociology", fees: fee(10000, 20000, 40000) },
      { id: "ma-hindi", fees: fee(10000, 20000, 40000) },
      { id: "ma-economics", fees: fee(10000, 20000, 40000) },
      { id: "ma-polsci", fees: fee(10000, 20000, 40000) },
      { id: "mlib", duration: "1 year", fees: fee(10000, 20000, 20000) },
    ],
    adminCharges: standardCharges,
    feeNotes: [
      "Semester fees are as published by GKU Online. Annual and lump-sum amounts are calculated from the semester fee.",
      "Administrative charges (registration, examination) are payable in addition — confirm the final amount with our counsellor before payment.",
    ],
  },
  {
    slug: "cu-online",
    campus: [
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
    logo: "/logos/universities/cu-online.webp",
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
    logo: "/logos/universities/dbu.png",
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
    tagline: "Affordable online UG and PG degrees from Desh Bhagat University.",
    intro:
      "Online undergraduate and postgraduate programmes from Desh Bhagat University, including BBA, B.Com, MBA, MCA and M.A. programmes at affordable fees.",
    overview: [
      "DBU Online offers online degree programmes from Desh Bhagat University, Punjab, in management, commerce, computer applications, journalism, library science and the humanities.",
      "Compare programmes and fees below, then send an enquiry — our counsellors will guide you through eligibility and the admission process.",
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
