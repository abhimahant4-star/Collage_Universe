import type { CategoryId } from "./categories";
import { imageUrl } from "./colleges";

/**
 * Shared photo library (Unsplash photo ids, free commercial licence).
 * Change an id here and it updates everywhere it is used.
 */

/** Default photo per education stream. */
export const CATEGORY_IMAGE: Record<CategoryId, string> = {
  management: "1556761175-b413da4baf72",
  "computer-applications": "1516321318423-f06f85e504b3",
  commerce: "1434030216411-0b793f4b4173",
  arts: "1521587760476-6c12a4b040da",
  science: "1501504905252-473c47e087f8",
  education: "1571260899304-425eee4c7efc",
  engineering: "1581091226825-a6a2a5aee158",
  medical: "1576091160550-2173dba999ef",
};

/** Programme-specific photos (fall back to the stream photo). */
export const COURSE_IMAGE: Record<string, string> = {
  "ma-jmc": "1499951360447-b19be8fe80f5",
  "ba-jmc": "1499951360447-b19be8fe80f5",
  "ma-english": "1488190211105-8b0e65b80b4e",
  "ma-history": "1521587760476-6c12a4b040da",
  "ma-economics": "1427504494785-3a9ca7044f45",
  "ma-polsci": "1564981797816-1043664bf78d",
  "ma-sociology": "1543269865-cbf427effbad",
  "ma-hindi": "1513258496099-48168024aec0",
  mlib: "1568792923760-d70635a89fdc",
  ba: "1571260899304-425eee4c7efc",
  "msc-maths": "1509062522246-3755977927d7",
  "mba-capm-pwc": "1552664730-d307ca884978",
  "bba-microsoft": "1531482615713-2afd69097998",
  "bca-microsoft": "1600880292203-757bb62b4baf",
  "mca-microsoft": "1517486808906-6ca8b3f04846",
  dba: "1573497019940-1c28c88b4f3e",
  dca: "1588196749597-9ff075ee6b5b",
  decce: "1580582932707-520aed937b7b",
};

export const courseImage = (id: string, category: CategoryId) => imageUrl(COURSE_IMAGE[id] ?? CATEGORY_IMAGE[category]);

/** Header slideshows for inner pages. */
export const HERO_IMAGES = {
  about: ["1524178232363-1fb2b075b655", "1522202176988-66273c2fd55f", "1543269865-cbf427effbad"],
  contact: ["1497633762265-9d179a990aa6", "1573497019940-1c28c88b4f3e", "1556761175-b413da4baf72"],
  colleges: ["1541339907198-e08756dedf3f", "1562774053-701939374585", "1607237138185-eedd9c632b0b"],
  legal: ["1521587760476-6c12a4b040da", "1434030216411-0b793f4b4173", "1501504905252-473c47e087f8"],
} as const;

export const heroImages = (key: keyof typeof HERO_IMAGES) => HERO_IMAGES[key].map((id) => imageUrl(id));

/** Small photos for general-purpose cards (steps, info boxes, highlights). */
export const CARD_IMAGES = {
  enquiry: "1573497019940-1c28c88b4f3e",
  counselling: "1600880292203-757bb62b4baf",
  apply: "1501504905252-473c47e087f8",
  selection: "1523240795612-9a054b0db644",
  eligibility: "1434030216411-0b793f4b4173",
  important: "1516321318423-f06f85e504b3",
  documents: "1488190211105-8b0e65b80b4e",
  programmes: "1571260899304-425eee4c7efc",
  fees: "1501504905252-473c47e087f8",
  recognition: "1600880292203-757bb62b4baf",
  online: "1588196749597-9ff075ee6b5b",
  support: "1573497019940-1c28c88b4f3e",
  facilities: "1562774053-701939374585",
  infrastructure: "1541339907198-e08756dedf3f",
  mission: "1522202176988-66273c2fd55f",
  vision: "1427504494785-3a9ca7044f45",
  promise: "1543269865-cbf427effbad",
  phone: "1573497019940-1c28c88b4f3e",
  whatsapp: "1610484826967-09c5720778c7",
  email: "1516321318423-f06f85e504b3",
  office: "1556761175-b413da4baf72",
  hours: "1434030216411-0b793f4b4173",
  story1: "1513258496099-48168024aec0",
  story2: "1610484826967-09c5720778c7",
  story3: "1523240795612-9a054b0db644",
} as const;

export const cardImage = (key: keyof typeof CARD_IMAGES) => imageUrl(CARD_IMAGES[key]);
