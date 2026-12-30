/**
 * Site-wide settings. Every value here is a placeholder — replace it with
 * your real brand, contact details and links before going live.
 */
export const site = {
  name: "College Universe",
  tagline: "Online Degree Admissions",
  description:
    "College Universe helps you earn a recognised online degree from trusted universities — valid for government jobs and higher studies, with weekend exams, degrees on DigiLocker, job assistance and 24×7 support.",
  // Own setting first, then the address Vercel gives the live site, then the local dev server
  url: process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),

  contact: {
    phone: "+91 97000 99420",
    phoneHref: "tel:+919700099420",
    whatsapp: "+91 97000 99420",
    email: "admissions.cu@collegeuniverse.co.in",
    address: "Backside Sidh Shri Hanuman Mandir, Near Sewak Sabha Charitable Hospital, Fazilka (Punjab) 152123",
    hours: "9:00 AM – 7:00 PM",
    /** People students can call directly, shown on the Contact page. */
    people: [
      { name: "Simran Grover", phones: ["97000 99420"] },
      { name: "Sunil Grover", phones: ["98146 13939", "99141 93420"] },
    ],
  },

  /** Google Maps search: the landmark next to the office (the office itself is not on Google Maps yet). */
  mapQuery: "Sewak Sabha Charitable Hospital, Fazilka, Punjab 152123",

  social: {
    facebook: "https://facebook.com/",
    instagram: "https://instagram.com/",
    linkedin: "https://linkedin.com/",
    youtube: "https://youtube.com/",
    x: "https://x.com/",
  },

  /**
   * Mobile number rule used by every enquiry form (client and server).
   * Default: Indian 10-digit mobile starting 6–9, with optional +91 / 0 prefix.
   */
  mobilePattern: /^(?:\+?91[\s-]?|0)?[6-9]\d{9}$/,
  mobileHint: "10-digit mobile number, e.g. 98765 43210",

  /** "Partner universities" figure shown in the home page stats (set by the client). */
  partnerUniversities: 12,
  /** Across all partner universities, including those not listed on this website yet. Figure given by the owner. */
  onlineProgrammes: 55,
} as const;

export type Site = typeof site;
