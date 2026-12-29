/**
 * Photo plan — decides which photo goes in every photo slot on the site.
 *
 * Rules:
 *  1. A photo never appears twice on the same page.
 *  2. Every photo matches its card's topic (picked from topic pools in
 *     photoLibrary.ts, using the card's text).
 *  3. "Main" slots (x: true — page headers, highlights, careers and the home
 *     page's sections) use photos that appear on no other page.
 *
 * The plan is computed once, in a fixed order, so every page and every build
 * gets the same result. Pages read their photos with `photosFor(pageKey)`.
 */
import { PHOTO_LIBRARY, type PhotoTopic } from "./photoLibrary";
import { colleges } from "./colleges";
import { programmes, hasProgrammePages, relatedProgrammes } from "./programmes";
import { cuProgrammes } from "./cuProgrammes";
import { admissionSteps, benefits } from "./content";
import { courseById } from "./courses";
import { knowMoreFor, specialisationsFor } from "./programmeSections";

type T = PhotoTopic[];
/** One photo (t) or a list of photos with a topic list each (each). x = unique site-wide. */
type Slot = { t: T; x?: boolean } | { each: T[]; x?: boolean };
type Spec = { key: string; slots: Record<string, Slot>; reserve?: string[] };

/* ── Text → topics ──────────────────────────────────────────────────────── */
const RULES: [RegExp, T][] = [
  // admission steps & info cards
  [/harvard|certified module/i, ["certificate", "degree"]],
  [/hiring partner|recruiter/i, ["handshake", "hr", "meeting"]],
  [/scholarship/i, ["cap", "grad", "rupee"]],
  [/book your seat/i, ["rupee", "calc"]],
  [/on.?demand exam/i, ["exam", "stu_laptop"]],
  [/\bai\b.*support|learners? support/i, ["support", "robot"]],
  [/enquir|share your details|contact us|reach out/i, ["support", "phone", "w_office"]],
  [/counsell?ing call|counsell?or|talk to/i, ["support", "w_office", "phone"]],
  [/apply|application|submit|form\b/i, ["certificate", "notebook", "writer"]],
  [/selection|confirm|seat|enrol|fee payment|pay the admission/i, ["degree", "certificate", "handshake"]],
  [/important information|note\b/i, ["notebook", "lms", "online"]],
  [/start learning|get your login/i, ["online", "lms", "stu_laptop"]],
  [/fee|₹|rupee|price|cost|discount|\bebd\b|early bird|\bpay\b|payable|instal|lump sum|scholarship/i, ["rupee", "calc", "bank"]],
  [/naac|accredit|nirf|ranked/i, ["certificate", "degree", "grad"]],
  [/24.?7|helpline|whatsapp|\bcall\b|any hour|student support|admission support|support till|counselling support/i, ["support", "phone", "w_office"]],
  // section headings
  [/key highlight/i, ["cap", "degree", "grad"]],
  [/why choose/i, ["stu_laptop", "group"]],
  [/ideal candidate|who should/i, ["pro", "w_office", "m_office"]],
  [/teaching|methodolog/i, ["teacher", "online", "lms"]],
  [/eligibilit/i, ["certificate", "notebook"]],
  [/document/i, ["certificate", "notebook"]],
  [/admission process/i, ["support", "w_office"]],
  [/benefit|advantage/i, ["stu_study", "stu_laptop"]],
  [/career assistance|placement|job assistance/i, ["handshake", "meeting"]],
  [/career outcome|outcome/i, ["pro", "m_office"]],
  // highlight-style titles
  [/ugc|entitled|regular degree|equal to|same value/i, ["grad", "degree"]],
  [/government|govt|psc|ssc|upsc|competitive/i, ["policy", "parliament", "exam"]],
  [/live|recorded|class|lms|online/i, ["online", "lms", "stu_laptop"]],
  [/exam|weekend/i, ["exam", "notebook"]],
  [/digilocker|digital degree|marksheet/i, ["phone", "certificate"]],
  [/higher studies|phd|research|lecturer|net\b/i, ["research", "library"]],
  [/forex|foreign exchange|currency/i, ["rupee", "stock", "bank"]],
  [/international relations|geopolit|diplomac/i, ["parliament", "policy", "globe"]],
  [/information technology|\bit\b|it-enabled/i, ["code", "server", "network", "cloud", "cyber", "mobiledev"]],
  [/retail|e-commerce|ecommerce|omni.?channel/i, ["retail", "parcel", "shop"]],
  [/abroad|wes|global|international|foreign|export|relations/i, ["globe", "airport", "port"]],
  [/promotion|private job|career growth/i, ["m_office", "pro", "meeting"]],
  [/speciali[sz]ations?\b|choose your/i, ["sticky", "stu_study"]],
  [/case stud|business case|project|capstone|portfolio/i, ["presentation", "teamwork", "sticky"]],
  // subjects, specialisations, job roles
  [/health|hospital|medical|pharma|nurs/i, ["hospital", "nurse"]],
  [/disaster|climate|emergency/i, ["rescue"]],
  [/event|wedding|entertainment|sports & culture/i, ["events", "cinema"]],
  [/journal|news|reporter|anchor|press/i, ["news", "newspaper", "camera"]],
  [/podcast|radio|producer|media|broadcast|film|video/i, ["camera", "cinema", "podcast"]],
  [/content|writer|copy|editor|script|translat/i, ["writer", "notebook"]],
  [/\bpr\b|public relations|communication|social media/i, ["social", "podcast", "presentation"]],
  [/travel|touris|hotel|hospitality/i, ["tourism", "hotel"]],
  [/airline|airport|aviation/i, ["airport", "airline"]],
  [/\bar\b.*\bvr\b|virtual reality|augmented|metaverse|\(meta\)/i, ["vr", "uiux"]],
  [/ui\b|ux|design|unity|animation/i, ["uiux", "vr", "sticky"]],
  [/cloud|devops/i, ["cloud", "server"]],
  [/cyber|security|ethical hack/i, ["cyber", "network"]],
  [/network|system admin|database|it support|technical support/i, ["network", "server"]],
  [/agentic|artificial|\bai\b|machine|deep learning|nlp|intelligence/i, ["ai", "robot"]],
  [/data|analytic|statistic|business intelligence/i, ["dashboard", "statistics"]],
  [/full stack|web|software|developer|programm|engineer|\bit\b|information technology|consultant|bca|mca|computer|app\b|mobile/i, ["code", "mobiledev", "stu_laptop"]],
  [/digital marketing|seo|social media|affiliate|influencer/i, ["social", "phone", "ads"]],
  [/brand|advert/i, ["brand", "ads"]],
  [/business development|sales/i, ["handshake", "meeting", "presentation"]],
  [/market/i, ["ads", "social", "meeting"]],
  [/human|\bhr\b|talent|people|recruit/i, ["hr", "w_office", "meeting"]],
  [/entrepreneur|family business|startup|founder|own business/i, ["shop", "handshake"]],
  [/product/i, ["sticky", "uiux"]],
  [/bank|insurance|loan/i, ["bank", "rupee"]],
  [/account|tax|audit|gst|commerce|b\.?com|m\.?com/i, ["calc", "rupee"]],
  [/financ|invest|wealth|portfolio|treasury|fintech/i, ["stock", "rupee", "calc"]],
  [/econom/i, ["economics", "statistics"]],
  [/math/i, ["maths", "statistics"]],
  [/logistic|supply|warehouse|procure|inventory|distribution/i, ["warehouse", "supply", "port"]],
  [/operation|quality|production|manufactur/i, ["quality", "warehouse"]],
  [/hindi/i, ["hindi", "library"]],
  [/history|heritage|archiv|museum/i, ["history", "library"]],
  [/politic|govern|public admin|civil service|diplomac|polic/i, ["parliament", "policy"]],
  [/sociolog|social work|ngo|community/i, ["group", "shop"]],
  [/english|literature|language|linguist/i, ["library", "writer"]],
  [/librar|information science|knowledge|documentation/i, ["library"]],
  [/teach|school|lecturer|trainer|tutor|child|education/i, ["teacher", "classroom"]],
  [/\bprogrammes?\b|\bug\b|\bpg\b|diploma|postgraduate|undergraduate|academic/i, ["library", "stu_study", "grad"]],
  [/general management|management trainee|manager|leader|strateg|corporate|administrat|executive|office/i, ["m_office", "meeting", "w_office"]],
  [/law|legal|ethic|justice/i, ["ethics"]],
];

/** Topics of the first rule that matches the text (the most specific one), else the fallback. */
const topicsFor = (text: string, fallback: T = ["stu_study", "stu_laptop"]): T => {
  for (const [re, t] of RULES) if (re.test(text)) return t;
  return fallback;
};

/** Photo topics for a programme (by programme slug or course id). */
const PROGRAMME_TOPICS: Record<string, T> = {
  mba: ["meeting", "m_office"], "mba-capm-pwc": ["presentation", "m_office"],
  bba: ["teamwork", "w_office", "presentation"], "bba-microsoft": ["stu_laptop", "presentation"],
  bca: ["code", "stu_laptop"], "bca-microsoft": ["cloud", "code"],
  mca: ["server", "code"], "mca-microsoft": ["cloud", "server"],
  ba: ["library", "stu_study"], "ba-jmc": ["news", "camera"], bcom: ["calc", "rupee"], mcom: ["stock", "calc"],
  "ma-english": ["library", "writer"], "ma-history": ["history"], "ma-economics": ["economics"],
  "ma-polsci": ["parliament", "policy"], "ma-sociology": ["group", "shop"], "ma-hindi": ["hindi"],
  "ma-jmc": ["podcast", "camera"], "msc-maths": ["maths"], "msc-data-science": ["dashboard", "ai"],
  mlib: ["library"], dba: ["handshake", "m_office"], dca: ["phone", "stu_laptop"], decce: ["teacher", "classroom"],
};
/** Added after the photos were approved: they get their photo last (see addLate), so no other photo on the site moves. */
const LATE_TOPICS: Record<string, T> = {
  dlib: ["library"], "diploma-journalism": ["news", "newspaper", "podcast"], "diploma-gda": ["nurse", "hospital"],
  "diploma-hrm": ["hr", "meeting"], "diploma-front-office": ["hotel", "support"], "diploma-digital-marketing": ["social", "ads"],
};
export const programmeTopics = (id: string): T => PROGRAMME_TOPICS[id] ?? ["stu_study", "stu_laptop"];

/* ── Page specs ─────────────────────────────────────────────────────────── */
const HOME_HERO = ["1790339613413-4908b5e9faff", "1635246500840-4e3358bcd50d", "1675664535418-959dd68004fd", "1577962917302-cd874c4e31d2"];

function homeSpec(): Spec {
  return {
    key: "home",
    reserve: HOME_HERO,
    slots: {
      // No longer shown. Kept so the photos picked for the other sections do not move.
      recognition: { x: true, each: [["parliament", "policy"], ["library", "certificate"], ["cap", "grad"], ["globe", "airport"], ["degree", "grad"]] },
      programmeCards: { x: true, each: programmes.filter((p) => !LATE_TOPICS[p.slug]).map((p) => programmeTopics(p.slug)) },
      counsellingBg: { x: true, t: ["group", "stu_laptop"] },
      counsellingTiles: { x: true, each: [["support", "w_office"], ["rupee", "calc"], ["policy", "parliament"]] },
      benefits: { x: true, each: benefits.map((b) => topicsFor(b.title)) },
      statsBand: { x: true, t: ["library", "campus"] },
      ugcBenefits: { x: true, each: [["degree", "grad"], ["policy", "parliament"], ["exam", "notebook"], ["research", "library"], ["globe", "airport"], ["m_office", "pro"]] },
      recognitionPanels: { x: true, each: [["parliament", "policy"], ["globe", "airport"]] },
      counsellor: { x: true, t: ["w_office", "support"] },
      digilockerBg: { x: true, t: ["cap", "degree"] },
      didYouKnow: { x: true, each: [["grad", "degree"], ["exam", "notebook"], ["rupee", "calc"]] },
      career: { x: true, t: ["handshake", "meeting", "presentation"] },
      supportBg: { x: true, t: ["support", "w_office"] },
      support: { x: true, each: [["support"], ["support", "phone"], ["lms", "online"], ["exam", "notebook"], ["certificate", "notebook"], ["rupee", "calc"]] },
      whyOnline: { x: true, each: [["stu_laptop", "online"], ["m_office", "meeting"], ["code", "presentation"]] },
      reviewsBg: { x: true, t: ["grad", "cap"] },
      // No longer shown. Kept so the photos picked for the other pages do not move.
      reviewHeaders: { x: true, each: Array.from({ length: 9 }, () => ["grad", "cap", "degree", "campus"] as T) },
      faq: { x: true, t: ["stu_study", "stu_laptop"] }, // no longer shown; kept so other photos do not move
      cta: { x: true, t: ["stu_laptop", "group"] },
    },
  };
}

const simpleHero = (key: string, hero: T[], extra: Record<string, Slot> = {}): Spec => ({
  key,
  slots: { hero: { x: true, each: hero }, ...extra },
});

function aboutSpec(): Spec {
  return simpleHero("about", [["group", "stu_laptop"], ["grad", "cap"], ["meeting", "w_office"]], {
    intro: { x: true, each: [["classroom", "teacher"], ["library"]] },
    values: { x: true, each: [["sticky", "presentation"], ["globe", "pro"], ["handshake", "support"]] },
    howWeHelp: { x: true, each: [["support", "w_office"], ["rupee", "calc"], ["certificate", "notebook"], ["support", "handshake"]] },
    benefits: { x: true, each: benefits.map((b) => topicsFor(b.title)) },
  });
}

function contactSpec(): Spec {
  return simpleHero("contact", [["support", "w_office"], ["w_office", "phone"], ["meeting", "m_office"]], {
    items: { x: true, each: [["phone", "support"], ["phone", "social"], ["writer", "notebook"], ["w_office", "m_office"], ["notebook", "calc"]] },
  });
}

function universitySpec(slug: string): Spec {
  const u = colleges.find((c) => c.slug === slug)!;
  return {
    key: `uni:${slug}`,
    slots: {
      popular: { each: u.courses.filter((c) => !LATE_TOPICS[c.id]).map((c) => programmeTopics(c.id)) },
      keyHighlightsHeader: { t: ["grad", "cap", "degree"] },
      keyHighlights: { each: u.highlights.map((h) => topicsFor(h)) },
      facilitiesHeader: { t: ["library", "classroom"] },
      courses: { each: u.courses.filter((c) => !LATE_TOPICS[c.id]).map((c) => programmeTopics(c.id)) },
      fees: { each: [["rupee", "calc"], ["calc", "notebook"]] },
      applyBg: { t: ["grad", "cap"] },
      applyTiles: { each: [["stu_laptop", "sticky"], ["rupee", "calc"], ["support", "phone"]] },
      steps: { each: u.admission.process.map((st) => topicsFor(st.title + " " + st.text)) },
      infoLists: { each: [topicsFor("Eligibility requirements"), topicsFor("Important information"), topicsFor("Required documents")] },
      highlightsBg: { t: ["group", "grad"] },
      // same order as the page: Academic Programmes, Flexible Fee Payment, Recognition / Learning Mode, Admission Support
      highlightCards: { each: u.whyCards?.length ? u.whyCards.map((w) => topicsFor(`${w.title} ${w.text}`)) : [["library", "stu_study"], ["rupee", "calc"], u.recognition ? ["certificate", "degree", "grad"] : ["online", "lms"], ["support", "w_office"]] },
      digilockerBg: { t: ["cap", "degree", "phone"] },
      faqCard: { t: ["stu_laptop", "stu_study"] },
    },
  };
}

function programmeSpec(uniSlug: string, slug: string): Spec {
  const p = programmes.find((x) => x.slug === slug)!;
  const cu = uniSlug === "cu-online" ? cuProgrammes[slug] : undefined;
  const pt = programmeTopics(slug);
  const level = courseById(p.courseIds[0]).level;
  const specNames = specialisationsFor(cu, cuProgrammes[slug], true, courseById(p.courseIds[0]).specialisations ?? []).map((s) => s.name);
  const careers = cu?.careers.length ? cu.careers.map((c) => c.role) : p.careers.map((c) => c.role);
  const knowMore = knowMoreFor(cu, level).map((s) => s.heading);
  const curriculumCount = cu?.curriculum.length || p.curriculum.length;
  const u = colleges.find((c) => c.slug === uniSlug)!;
  const related = relatedProgrammes(slug, u.courses);
  return {
    key: `prog:${uniSlug}:${slug}`,
    slots: {
      hero: { x: true, t: pt },
      // card's own topic only (the programme topic is just the fallback when nothing matches)
      highlights: { x: true, each: p.highlights.map((h) => topicsFor(h.title + " " + h.text, pt)) },
      careers: { x: true, each: careers.map((r) => topicsFor(r, pt)) },
      statsBg: { t: ["online", "lms"] },
      optionsBg: { t: pt },
      skills: { t: ["stu_study", "notebook"] },
      who: { t: ["pro", "w_office"] },
      specsBg: { t: pt },
      specs: { each: specNames.map((n) => topicsFor(n, pt)) },
      curriculum: { each: Array.from({ length: curriculumCount }, () => ["notebook", "stu_study", "library", "online", "exam"] as T) },
      fees: { each: [["rupee"], ["calc"], ["support"]] },
      knowMore: { each: knowMore.map((h) => topicsFor(h)) },
      careersBg: { t: ["m_office", "meeting"] },
      steps: { each: admissionSteps.map((st) => topicsFor(st.title + " " + st.text)) },
      applyBg: { t: ["grad", "cap"] },
      faq: { t: ["stu_study", "stu_laptop"] },
      related: { each: related.map((r) => programmeTopics(r.slug)) },
    },
  };
}

/* ── Allocation engine ──────────────────────────────────────────────────── */
/**
 * Photos from one photoshoot (same people, same room) are "a series". A page
 * shows at most one photo per series, so the same model never appears twice.
 * Pexels/Unsplash ids from one shoot are uploaded together, so close ids = one shoot.
 */
const seriesOf = (id: string) => (id.startsWith("px:") ? "px" + Math.floor(Number(id.slice(3)) / 6000) : "u" + Math.floor(Number(id.split("-")[0]) / 1e7));

/** When a card's own topics run out: varied, broadly relevant photos before the big office photoshoot. */
const FALLBACK: T = ["stu_laptop", "stu_study", "online", "lms", "notebook", "w_office", "pro", "support", "certificate", "degree", "grad", "m_office", "meeting"];

function allocate(specs: Spec[]) {
  const owner = new Map<string, string>(); // photo → page that uses it exclusively
  const count = new Map<string, number>(); // photo → number of pages using it
  const used = new Map<string, Set<string>>(); // page → photos on that page
  const series = new Map<string, Map<string, number>>(); // page → series → photos used
  const out: Record<string, Record<string, string | string[]>> = {};

  const pageUsed = (k: string) => used.get(k) ?? used.set(k, new Set()).get(k)!;
  const pageSeries = (k: string) => series.get(k) ?? series.set(k, new Map()).get(k)!;
  const mark = (page: string, id: string, exclusive: boolean) => {
    pageUsed(page).add(id);
    const ps = pageSeries(page);
    ps.set(seriesOf(id), (ps.get(seriesOf(id)) ?? 0) + 1);
    count.set(id, (count.get(id) ?? 0) + 1);
    if (exclusive) owner.set(id, page);
  };
  const pick = (page: string, topics: T, exclusive: boolean): string => {
    const set = pageUsed(page);
    const ps = pageSeries(page);
    // Relevance first: try the card's own topics with every relaxation before falling back.
    for (const lists of [topics, FALLBACK]) {
      for (const limit of [1, 2, Infinity]) {
        const seriesOk = (id: string) => (ps.get(seriesOf(id)) ?? 0) < limit;
        if (exclusive) {
          for (const t of lists) for (const id of PHOTO_LIBRARY[t]) if (!set.has(id) && !count.get(id) && seriesOk(id)) return (mark(page, id, true), id);
        }
        // shared: unused on this page, not owned by another page, least used site-wide
        for (const t of lists) {
          let best: string | undefined;
          for (const id of PHOTO_LIBRARY[t]) {
            if (set.has(id) || (owner.has(id) && owner.get(id) !== page) || !seriesOk(id)) continue;
            if (best === undefined || (count.get(id) ?? 0) < (count.get(best) ?? 0)) best = id;
          }
          if (best) return (mark(page, best, false), best);
        }
      }
      // still nothing on-topic: reuse an on-topic photo from another page rather than show an unrelated one
      if (lists === topics) {
        for (const t of lists) for (const id of PHOTO_LIBRARY[t]) if (!set.has(id)) return (mark(page, id, false), id);
      }
    }
    throw new Error(`photoPlan: ran out of photos for ${page}`);
  };

  for (const s of specs) {
    out[s.key] = {};
    for (const id of s.reserve ?? []) mark(s.key, id, true);
  }
  // Phase 1: exclusive slots on every page; Phase 2: shared slots.
  for (const phase of [true, false]) {
    for (const s of specs) {
      for (const [name, slot] of Object.entries(s.slots)) {
        if (!!slot.x !== phase) continue;
        out[s.key][name] = "each" in slot ? slot.each.map((t) => pick(s.key, t, phase)) : pick(s.key, slot.t, phase);
      }
    }
  }
  return out;
}

/** Adds a photo for each late course to the end of a page's card list: one not used anywhere yet, else one not on that page. */
function addLate(out: ReturnType<typeof allocate>, page: string, slot: string, ids: string[]) {
  for (const id of ids) {
    const photos = LATE_TOPICS[id].flatMap((t) => PHOTO_LIBRARY[t] as readonly string[]);
    const here = new Set(Object.values(out[page]).flat());
    const all = new Set(Object.values(out).flatMap((p) => Object.values(p).flat()));
    (out[page][slot] as string[]).push(photos.find((p) => !all.has(p)) ?? photos.find((p) => !here.has(p)) ?? photos[0]);
  }
}

let PLAN: ReturnType<typeof allocate> | undefined;
function plan() {
  if (!PLAN) {
    const specs: Spec[] = [
      homeSpec(),
      aboutSpec(),
      contactSpec(),
      simpleHero("legal:privacy", [["certificate", "notebook"], ["phone", "cyber"], ["ethics", "notebook"]]),
      simpleHero("legal:terms", [["ethics", "certificate"], ["handshake", "notebook"], ["notebook", "writer"]]),
      ...colleges.map((u) => universitySpec(u.slug)),
      ...colleges.filter((u) => hasProgrammePages(u.slug)).flatMap((u) =>
        programmes.filter((p) => p.courseIds.some((id) => u.courses.some((c) => c.id === id))).map((p) => programmeSpec(u.slug, p.slug)),
      ),
    ];
    PLAN = allocate(specs);
    addLate(PLAN, "home", "programmeCards", programmes.map((p) => p.slug).filter((id) => LATE_TOPICS[id]));
    for (const u of colleges) addLate(PLAN, `uni:${u.slug}`, "courses", u.courses.map((c) => c.id).filter((id) => LATE_TOPICS[id]));
  }
  return PLAN;
}

/** Home "career support": a smiling professional with his team instead of a faceless handshake. */
const CAREER_SWAP: Record<string, string> = { "px:4963359": "px:7581111" };

/** Unsuitable for a course page (man in a party hat): show the homepage MBA photo instead. Swapped here so no other photo moves. */
const UNSUITABLE = "px:7580800";
const suitable = (id: string) => CAREER_SWAP[id] ?? (id === UNSUITABLE ? (plan().home.programmeCards as string[])[programmes.findIndex((p) => p.slug === "mba")] : id);

/** Photos for one page. Single slots are a photo id; list slots are arrays (same order as the page's items). */
export function photosFor(pageKey: string) {
  const p = plan()[pageKey];
  if (!p) throw new Error(`photoPlan: no plan for ${pageKey}`);
  return {
    one: (slot: string) => suitable(p[slot] as string),
    list: (slot: string) => ((p[slot] as string[] | undefined) ?? []).map(suitable),
  };
}

/** For checks/tests: the whole plan. */
export const fullPhotoPlan = () => plan();
