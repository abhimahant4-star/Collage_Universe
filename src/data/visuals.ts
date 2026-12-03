/**
 * Picks a matching photo (Unsplash id) for a piece of programme text —
 * a specialisation, a section heading, a job role or a highlight.
 * Photos are from the checked pool of Indian students & professionals.
 */
const IMG = {
  marketing: "1770626899426-baed57609a30",
  digital: "1675664534136-51375fb40129",
  hr: "1770627016447-cb9d29ed0398",
  global: "1771244702701-6c9edac63255",
  founder: "1686249959385-ee6c7dcdf0ec",
  finance: "1460925895917-afdab827c52f",
  bank: "1601597111158-2fceff292cdc",
  accounts: "1554224155-6726b3ff858f",
  data: "1551288049-bebda4e38f71",
  cloud: "1558494949-ef010cbdcc31",
  code: "1516321318423-f06f85e504b3",
  dev: "1654262609484-76d1a8f3b016",
  ops: "1577962917302-cd874c4e31d2",
  health: "1576091160550-2173dba999ef",
  events: "1558023598-0afa967eac90",
  media: "1590602847861-f357a9332bbc",
  travel: "1635246500840-4e3358bcd50d",
  disaster: "1757877151735-e48f41c26393",
  design: "1675664535418-959dd68004fd",
  grads: "1790339611806-1f50a1c443a6",
  campus: "1635246550194-11af93a2763f",
  friends: "1682962232755-f1d051ddb638",
  study: "1675664535418-959dd68004fd",
  notebook: "1757877151735-e48f41c26393",
  documents: "1434030216411-0b793f4b4173",
  desk: "1770627016447-cb9d29ed0398",
  team: "1637589316488-6d4c41b335cd",
  writing: "1654063841940-76939eeb1c73",
  teacher: "1544456203-0af5a69f5789",
} as const;

const RULES: [RegExp, keyof typeof IMG][] = [
  // section headings
  [/key highlight/i, "grads"],
  [/why choose/i, "campus"],
  [/ideal candidate|who should/i, "friends"],
  [/teaching|methodolog/i, "study"],
  [/eligibilit/i, "notebook"],
  [/document/i, "documents"],
  [/admission process/i, "desk"],
  [/benefit|advantage/i, "team"],
  [/career assistance|placement/i, "marketing"],
  [/career outcome|outcome/i, "global"],
  // subjects / specialisations / roles
  [/health|hospital|medical|pharma/i, "health"],
  [/disaster|climate/i, "disaster"],
  [/event|wedding|entertainment/i, "events"],
  [/media|journal|content|writer|pr executive|communication|anchor/i, "media"],
  [/travel|touris|airline|airport|aviation/i, "travel"],
  [/ui|ux|design|ar & vr|ar and vr|unity|animation/i, "design"],
  [/cloud|cyber|network|system admin|devops/i, "cloud"],
  [/data|analytic|artificial|\bai\b|agentic|machine|intelligence/i, "data"],
  [/full stack|web|software|developer|program|engineer|\bit\b|information technology|consultant/i, "code"],
  [/digital marketing|social media|e-commerce|ecommerce|retail/i, "digital"],
  [/market|brand|advert|sales|business development/i, "marketing"],
  [/human|\bhr\b|talent|people/i, "hr"],
  [/international|global|foreign|forex|relations|export/i, "global"],
  [/entrepreneur|family business|startup|founder|product/i, "founder"],
  [/bank|insurance/i, "bank"],
  [/account|tax|audit|commerce/i, "accounts"],
  [/financ|invest|wealth|econom/i, "finance"],
  [/logistic|supply|operation|quality|general management|management trainee/i, "ops"],
  [/teach|lecturer|trainer|language/i, "teacher"],
];

/** Unsplash id for a piece of text; falls back to a rotating set. */
export function photoFor(text: string, i = 0): string {
  for (const [re, key] of RULES) if (re.test(text)) return IMG[key];
  const pool = [IMG.study, IMG.team, IMG.friends, IMG.writing, IMG.grads, IMG.desk];
  return pool[i % pool.length];
}
