// Config for the Karnataka SSLC (KSEAB Class 10) BOARD PYQ ingestion.
//
// ── SOURCE ────────────────────────────────────────────────────────────────────
// KSEAB keeps no past papers online. The papers here are scans of the board's
// print (subject code, set and date on the cover; the English-medium paper,
// English questions under Kannada headings): 2023, 2024 and 2026 hosted by
// selfstudys.com (`/sitepdfs/<id>`), 2025 by karnatakaboard.com
// (`/papers/class-10-<subject>-<code>-set-a-apr-2025.pdf`), downloaded under
// the owner's standing OK for board-print scans and saved under our own names
// in SOURCE_ROOT.
//
// ── SCOPE (owner, 2026-12-07) ─────────────────────────────────────────────────
// SSLC Exam 1 (March/April) 2023-2026, Mathematics (81-E), Science (83-E) and
// Social Science (85-E, the whole paper), Set A of each. A paper id is
// "<year>-<code>-<set>" ("2026-83E-A"). English only: the Kannada headings are
// not stored.
//
// ── CHAPTERS ──────────────────────────────────────────────────────────────────
// Mathematics and Science are taught from the NCERT books (KTBS prints them in
// Karnataka's order), so they file under CBSE 10's chapter names, plus the old
// NCERT chapters the rationalised books dropped (shared with the Bihar lane).
// Social Science is Karnataka's OWN book (KTBS Social Science Parts 1 and 2,
// revised 2022: History, Political Science, Sociology, Geography, Economics,
// Business Studies, 33 chapters), so it files under those chapters alone
// (SOCIAL_CHAPTERS), never CBSE's.
//
// ── ANSWERS ───────────────────────────────────────────────────────────────────
// No KSEAB key for these sets could be found. Every MCQ is SOLVED here
// (derived/<id>.blind.json `answers`); the scans carry a reader's pen marks,
// read into `ticks` as a second reading, never a key. A stored answer that
// differs from the blind pass or a tick needs a hand-settled entry in
// data/<id>.settled.json. How an answer was got never goes into a solution
// (owner rule 2026-11-22).
import { join } from "node:path";

export { ORG_ID, CREATED_BY } from "../practice/config";
import { CHAPTERS, EXAM_ID_CBSE_10 } from "../ncert/config";
import { EXTRA_CHAPTERS as BIHAR_EXTRA } from "../bseb-matric/config";

export const SOURCE_ROOT = "C:\\Vilas\\PYQVault\\PYQs\\Karnataka_SSLC\\PYQPs";
export const DATA = join(__dirname, "data"); // committed: the solved papers + settled disputes
export const DERIVED = join(__dirname, "derived"); // committed: the blind pass + the ticks as read
export const FIGURES = join(__dirname, "figures"); // committed: the cropped figures (crop.py)

/** Filled by seed-exam.ts --apply. Empty means "not seeded yet" and commit refuses. */
export const EXAM_ID_KA_10 = "75623b6e-6d48-482c-838c-cf609db47481";
export const EXAM_NAME_KA_10 = "Karnataka SSLC";

export type KaSubjectKey = "maths" | "science" | "social";

export type KaSubject = {
  key: KaSubjectKey;
  /** The DB subject name (CBSE 10's, so a chapter reads the same across boards). */
  subjectName: string;
};

export const SUBJECTS: Record<KaSubjectKey, KaSubject> = {
  maths: { key: "maths", subjectName: "Mathematics" },
  science: { key: "science", subjectName: "Science" },
  social: { key: "social", subjectName: "Social Science" },
};

/** Paper id "<year>-<code>-<set>" -> its subject, source file in SOURCE_ROOT and the month it was sat (off each cover). */
export const PAPERS: Record<string, { subject: KaSubjectKey; file: string; month: "March" | "April" }> = {
  // 2026: Science 23 Mar, Maths 28 Mar, Social Science 2 Apr.
  "2026-81E-A": { subject: "maths", file: "2026_Maths_81E_SetA.pdf", month: "March" },
  "2026-83E-A": { subject: "science", file: "2026_Science_83E_SetA.pdf", month: "March" },
  "2026-85E-A": { subject: "social", file: "2026_Social_85E_SetA.pdf", month: "April" },
  // 2025: Maths 24 Mar, Social Science 29 Mar, Science 2 Apr.
  "2025-81E-A": { subject: "maths", file: "2025_Maths_81E_SetA.pdf", month: "March" },
  "2025-83E-A": { subject: "science", file: "2025_Science_83E_SetA.pdf", month: "April" },
  "2025-85E-A": { subject: "social", file: "2025_Social_85E_SetA.pdf", month: "March" },
  // 2024: Social Science 27 Mar, Science 30 Mar, Maths 2 Apr.
  "2024-81E-A": { subject: "maths", file: "2024_Maths_81E_SetA.pdf", month: "April" },
  "2024-83E-A": { subject: "science", file: "2024_Science_83E_SetA.pdf", month: "March" },
  "2024-85E-A": { subject: "social", file: "2024_Social_85E_SetA.pdf", month: "March" },
  // 2023: Maths 3 Apr, Science 10 Apr, Social Science 15 Apr.
  "2023-81E-A": { subject: "maths", file: "2023_Maths_81E_SetA.pdf", month: "April" },
  "2023-83E-A": { subject: "science", file: "2023_Science_83E_SetA.pdf", month: "April" },
  "2023-85E-A": { subject: "social", file: "2023_Social_85E_SetA.pdf", month: "April" },
};

/**
 * Karnataka's own Social Science book (KTBS, revised 2022), its 33 chapters in
 * book order (Part 1: 1-16, Part 2: 17-33), each with the sections a question
 * files under. Chapter names are the book's, in title case.
 */
export const SOCIAL_CHAPTERS: Record<string, string[]> = {
  // History
  "The Advent of Europeans to India": ["European Trade Companies", "The Carnatic Wars", "Plassey, Buxar and the Dual Government"],
  "The Extension of the British Rule": ["Anglo-Maratha Wars", "Subsidiary Alliance", "Doctrine of Lapse and Consolidation of British Power"],
  "The Impact of the British Rule in India": ["Administrative and Judicial System", "Land Tax Policies", "Modern Education", "Constitutional Development"],
  "Opposition to British Rule in Karnataka and Wodiyars of Mysore": ["Wodiyars of Mysore", "Hyder Ali, Tipu Sultan and the Anglo-Mysore Wars", "Rebellions in Karnataka"],
  "Social and Religious Reform Movements": ["Brahmo, Arya and Prarthana Samaj", "Satyashodhak Samaj and the Aligarh Movement", "Ramakrishna Mission and the Theosophical Society"],
  "The First War of Indian Independence (1857)": ["Causes of the Revolt", "Spread of the Revolt", "Effects of the Revolt"],
  "The Freedom Struggle": [
    "Indian National Congress: Moderates and Extremists",
    "Revolutionaries",
    "The Gandhian Era",
    "Farmers', Labour and Tribal Movements",
    "Leaders of the Freedom Struggle",
    "Partition of India",
  ],
  "India After Independence": ["Refugees and Communal Riots", "Integration of the Princely States", "Linguistic Formation of States"],
  "World Wars and India's Role": ["The First World War", "Rise of Dictators", "The Second World War", "India's Role in the World Wars"],
  // Political Science
  "Challenges of India and Their Remedies": [
    "Communalism, Regionalism and Corruption",
    "Illiteracy, Poverty and Over-population",
    "Status of Women and Economic Inequality",
    "Profiteering and Smuggling",
  ],
  "India's Relationship with Other Countries": ["India and Pakistan", "India and China", "India, the USA and Russia"],
  "World Challenges and India's Role": ["Human Rights", "Economic Inequality", "Arms Race and Disarmament", "Terrorism"],
  "World Organisations": ["The United Nations", "UN Agencies", "Regional Organisations"],
  // Sociology
  "Social Stratification": ["Social Stratification", "Untouchability and Its Eradication"],
  "Work and Economic Life": ["Division of Labour", "Labour Discrimination and Unemployment", "Organised and Unorganised Workers"],
  "Collective Behaviour and Protests": ["Collective Behaviour", "Social Movements", "Women's Self Help Groups"],
  "Social Challenges": ["Child Labour", "Child Marriage", "Dowry", "Female Foeticide and Infanticide"],
  // Geography
  "India: Geographical Position and Physical Features": ["Location and Extent", "Physical Divisions", "Map Work"],
  "India: Seasons": ["Seasons of India", "Distribution of Rainfall"],
  "India: Soils": ["Types of Soils", "Soil Erosion and Conservation"],
  "India: Forest Resources": ["Types of Forests", "Conservation of Forests and Wildlife"],
  "India: Water Resources": ["Irrigation", "Multipurpose River Valley Projects", "Rainwater Harvesting"],
  "India: Land Use and Agriculture": ["Land Use", "Types of Farming and Food Crops", "Commercial Crops", "Horticulture and Floriculture"],
  "India: Mineral and Power Resources": ["Minerals", "Power Resources"],
  "India: Transport and Communication": ["Road and Rail Transport", "Air and Water Transport", "Communication"],
  "India: Major Industries": ["Location of Industries", "Major Industries", "Knowledge-based Industries"],
  "India: Natural Disasters": ["Cyclones and Floods", "Landslides and Coastal Erosion", "Earthquakes"],
  // Economics
  "Economy and Government": ["Planning and Five Year Plans", "Green Revolution", "NITI Aayog"],
  "Rural Development": ["Meaning and Importance of Rural Development", "Decentralisation and Panchayat Raj", "Women in Development"],
  "Public Finance and Budget": ["Public Finance", "Budget", "Public Expenditure and Revenue", "Deficits"],
  // Business Studies
  "Bank Transactions": ["Banks and Their Functions", "Types of Banks and Bank Accounts", "Opening and Operating a Bank Account"],
  "Entrepreneurship": ["Entrepreneurs", "Self Employment and Support Institutions"],
  "Consumer Education and Protection": ["Consumer Rights and Education", "Consumer Protection Act and Forums"],
};

/**
 * Chapters a Maths or Science paper may file onto beyond CBSE 10's: the old
 * NCERT chapters and sections the rationalised books dropped, shared with the
 * Bihar Class 10 lane (scripts/bseb-matric/config.ts).
 */
export const EXTRA_CHAPTERS: Partial<Record<KaSubjectKey, Record<string, string[]>>> = {
  maths: BIHAR_EXTRA.maths,
  science: BIHAR_EXTRA.science,
};

export function subtopicCatalog(subject: KaSubject): Map<string, string[]> {
  const out = new Map<string, string[]>();
  if (subject.key === "social") {
    for (const [ch, subs] of Object.entries(SOCIAL_CHAPTERS)) out.set(ch, [...subs]);
    return out;
  }
  for (const ch of Object.values(CHAPTERS)) {
    if (ch.examId !== EXAM_ID_CBSE_10 || ch.subjectName !== subject.subjectName) continue;
    out.set(ch.chapterName, [...new Set([...(out.get(ch.chapterName) ?? []), ...ch.subtopics])]);
  }
  for (const [ch, subs] of Object.entries(EXTRA_CHAPTERS[subject.key] ?? {})) {
    out.set(ch, [...new Set([...(out.get(ch) ?? []), ...subs])]);
  }
  return out;
}

/** Each paper's printed multiple-choice questions (filled in as each paper is read). */
const MCQ_COUNT: Record<string, number> = {
  "2026-maths": 8,
  "2026-science": 8,
  "2026-social": 8,
  "2025-maths": 8,
  "2025-science": 8,
  "2025-social": 8,
  "2024-maths": 8,
  "2024-science": 8,
  "2024-social": 8,
  "2023-maths": 8,
  "2023-science": 8,
  "2023-social": 8,
};

export const expectMcqFor = (year: number, subject: string): number | undefined => MCQ_COUNT[`${year}-${subject}`];

/**
 * The printed maximum and time, off each cover (80 marks, 10:00 to 1:15, the
 * 15 minutes of reading included). Every question is compulsory; some offer an
 * internal choice (OR, one side is answered), so the best score is the sum of
 * every row that is not an OR alternative.
 */
export const PAPER_RULES: Record<KaSubjectKey, { maxMarks: number; minutes: number }> = {
  maths: { maxMarks: 80, minutes: 195 },
  science: { maxMarks: 80, minutes: 195 },
  social: { maxMarks: 80, minutes: 195 },
};

/** Science prints three parts, each a subject of its own. */
export const SCIENCE_PARTS: Record<string, string> = { A: "Part A (Physics)", B: "Part B (Chemistry)", C: "Part C (Biology)" };
