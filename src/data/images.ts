import type { CategoryId } from "./categories";
import { imageUrl } from "./colleges";

/**
 * Shared photo library (Unsplash photo ids, free commercial licence).
 * Change an id here and it updates everywhere it is used.
 */

/** Default photo per education stream. */
export const CATEGORY_IMAGE: Record<CategoryId, string> = {
  management: "1686249959385-ee6c7dcdf0ec",
  "computer-applications": "1516321318423-f06f85e504b3",
  commerce: "1434030216411-0b793f4b4173",
  arts: "1521587760476-6c12a4b040da",
  science: "1501504905252-473c47e087f8",
  education: "1571260899304-425eee4c7efc",
  engineering: "1604177091072-b7b677a077f6",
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
  "ma-sociology": "1682527896065-c457f0245ea8",
  "ma-hindi": "1637589308599-3478cc55510d",
  mlib: "1568792923760-d70635a89fdc",
  ba: "1571260899304-425eee4c7efc",
  "msc-maths": "1682962232755-f1d051ddb638",
  "mba-capm-pwc": "1577962917302-cd874c4e31d2",
  "bba-microsoft": "1654262609484-76d1a8f3b016",
  "bca-microsoft": "1770626899426-baed57609a30",
  "mca-microsoft": "1558023598-0afa967eac90",
  dba: "1770627016447-cb9d29ed0398",
  dca: "1588196749597-9ff075ee6b5b",
  decce: "1580582932707-520aed937b7b",
};

export const courseImage = (id: string, category: CategoryId) => imageUrl(COURSE_IMAGE[id] ?? CATEGORY_IMAGE[category]);

/** Header slideshows for inner pages. */
export const HERO_IMAGES = {
  about: ["1635246550194-11af93a2763f", "1637589316488-6d4c41b335cd", "1682527896065-c457f0245ea8"],
  contact: ["1497633762265-9d179a990aa6", "1770627016447-cb9d29ed0398", "1686249959385-ee6c7dcdf0ec"],
  colleges: ["1790339611806-1f50a1c443a6", "1562774053-701939374585", "1607237138185-eedd9c632b0b"],
  legal: ["1521587760476-6c12a4b040da", "1434030216411-0b793f4b4173", "1501504905252-473c47e087f8"],
} as const;

/** Full-width header photo at high resolution (2560px, quality 85). */
export const heroPhoto = (id: string) =>
  id.startsWith("/") || id.startsWith("http")
    ? id
    : id.startsWith("px:")
      ? `https://images.pexels.com/photos/${id.slice(3)}/pexels-photo-${id.slice(3)}.jpeg?auto=compress&cs=tinysrgb&w=2560`
      : `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=2560&q=85`;

export const heroImages = (key: keyof typeof HERO_IMAGES) => HERO_IMAGES[key].map((id) => heroPhoto(id));

/** Small photos for general-purpose cards (steps, info boxes, highlights). */
export const CARD_IMAGES = {
  enquiry: "1770627016447-cb9d29ed0398",
  counselling: "1770626899426-baed57609a30",
  apply: "1501504905252-473c47e087f8",
  selection: "1686624386665-4cd01b96d0f6",
  eligibility: "1434030216411-0b793f4b4173",
  important: "1516321318423-f06f85e504b3",
  documents: "1488190211105-8b0e65b80b4e",
  programmes: "1571260899304-425eee4c7efc",
  fees: "1501504905252-473c47e087f8",
  recognition: "1770626899426-baed57609a30",
  online: "1588196749597-9ff075ee6b5b",
  support: "1770627016447-cb9d29ed0398",
  facilities: "1562774053-701939374585",
  infrastructure: "1790339611806-1f50a1c443a6",
  mission: "1637589316488-6d4c41b335cd",
  vision: "1427504494785-3a9ca7044f45",
  promise: "1682527896065-c457f0245ea8",
  phone: "1770627016447-cb9d29ed0398",
  whatsapp: "1654063841940-76939eeb1c73",
  email: "1516321318423-f06f85e504b3",
  office: "1686249959385-ee6c7dcdf0ec",
  hours: "1434030216411-0b793f4b4173",
  story1: "1637589308599-3478cc55510d",
  story2: "1654063841940-76939eeb1c73",
  story3: "1686624386665-4cd01b96d0f6",
} as const;

export const cardImage = (key: keyof typeof CARD_IMAGES) => imageUrl(CARD_IMAGES[key]);
