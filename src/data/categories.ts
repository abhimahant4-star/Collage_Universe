/** Education streams. `icon` maps to a Lucide icon in components/CategoryIcon. */
export type CategoryId =
  | "engineering"
  | "management"
  | "medical"
  | "arts"
  | "commerce"
  | "computer-applications"
  | "science"
  | "education";

export type Category = {
  id: CategoryId;
  name: string;
  short: string;
  description: string;
};

export const categories: Category[] = [
  {
    id: "engineering",
    name: "Engineering & Technology",
    short: "Engineering",
    description: "B.Tech, M.Tech and diploma programmes across core and emerging branches.",
  },
  {
    id: "management",
    name: "Management",
    short: "Management",
    description: "BBA, MBA and PGDM programmes that build business and leadership skills.",
  },
  {
    id: "medical",
    name: "Medical & Healthcare",
    short: "Healthcare",
    description: "Pharmacy, nursing, physiotherapy and allied health science programmes.",
  },
  {
    id: "arts",
    name: "Arts & Humanities",
    short: "Arts",
    description: "Literature, psychology, journalism and other humanities disciplines.",
  },
  {
    id: "commerce",
    name: "Commerce",
    short: "Commerce",
    description: "B.Com and M.Com programmes in accounting, finance and taxation.",
  },
  {
    id: "computer-applications",
    name: "Computer Applications",
    short: "Computer Apps",
    description: "BCA, MCA and IT programmes focused on software and applications.",
  },
  {
    id: "science",
    name: "Science",
    short: "Science",
    description: "B.Sc and M.Sc programmes in physical, chemical and life sciences.",
  },
  {
    id: "education",
    name: "Education",
    short: "Education",
    description: "B.Ed, M.Ed and teacher-training programmes for future educators.",
  },
];

export const categoryById = (id: CategoryId) => categories.find((c) => c.id === id)!;
