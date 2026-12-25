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
    email: "admissions@example.com",
    address: "Office No. 000, Sample Business Centre, Main Road, Your City – 000000",
    hours: "Monday – Saturday, 9:30 AM – 6:30 PM",
  },

  /** Google Maps embed. Replace `mapQuery` with your address or place name. */
  mapQuery: "Connaught Place, New Delhi",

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
