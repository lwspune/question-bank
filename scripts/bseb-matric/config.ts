// Config for the Bihar Board Class 10 (BSEB Matric, Secondary School Examination) BOARD PYQ ingestion.
//
// ── SOURCE ────────────────────────────────────────────────────────────────────
// BSEB posts no past papers. The papers here are SCANS OF THE BOARD'S PRINT
// (subject code, set letter, booklet serial number and the board's footer code
// on every page) hosted by selfstudys.com (`/sitepdfs/<id>`, listed on
// selfstudys.com/books/bihar/state-books/class-10th/{2024/49958,2025/56124,2026/58444}).
// Downloaded 2026-12-07 under the owner's standing OK for board-print scans
// and saved under our own names in SOURCE_ROOT. REJECTED: all three 2023 files
// selfstudys lists (Maths 110 Set C, Science 112 Set J, Social Science 111
// Set F): they are retyped (typeset text, options even printed out of order),
// a transcription, so 2023 is not ingested (kept in SOURCE_ROOT\rejected).
//
// ── SCOPE (owner, 2026-12-07) ─────────────────────────────────────────────────
// Annual exams (February) 2024-2026, Mathematics (110), Science (112) and the
// WHOLE Social Science paper (111: History, Political Science, Economics,
// Geography, Disaster Management), so every paper publishes whole on
// /question-papers. One set each (ten are printed). English only: the booklet
// prints Hindi then English for every question; no translation rows. The 2xx
// codes (210, 211, 212) are the same subjects' papers for another candidate
// group, not ingested.
//
// ── ANSWERS ───────────────────────────────────────────────────────────────────
// No key is open, so every MCQ is SOLVED here. A reader's pen ticks on the scan
// are read into derived/<id>.ticks.json as a second reading, never a key; every
// disagreement is settled by hand (data/<id>.settled.json). How an answer was
// got never goes into a solution (owner rule 2026-11-22).
import { join } from "node:path";

export { ORG_ID, CREATED_BY } from "../practice/config";
import { CHAPTERS, EXAM_ID_CBSE_10 } from "../ncert/config";

export const SOURCE_ROOT = "C:\\Vilas\\PYQVault\\PYQs\\Bihar_Board_10\\PYQPs";
export const OUT = join(__dirname, "out"); // gitignored: rendered pages
export const DATA = join(__dirname, "data"); // committed: transcriptions + answers
export const DERIVED = join(__dirname, "derived"); // committed: the blind pass + the ticks as read

/** Filled by seed-exam.ts --apply. Empty means "not seeded yet" and commit refuses. */
export const EXAM_ID_BR_10 = "5d691709-582e-41fc-a34c-624941731447";
export const EXAM_NAME_BR_10 = "Bihar Board Class 10";

export type BiSubjectKey = "maths" | "science" | "social";

export type BiSubject = {
  key: BiSubjectKey;
  /** BSEB's subject code, printed on the cover. */
  code: string;
  /** The DB subject name (the CBSE 10 name, so a chapter reads the same across boards). */
  subjectName: string;
};

export const SUBJECTS: Record<BiSubjectKey, BiSubject> = {
  maths: { key: "maths", code: "110", subjectName: "Mathematics" },
  science: { key: "science", code: "112", subjectName: "Science" },
  social: { key: "social", code: "111", subjectName: "Social Science" },
};

/** Paper id "<year>-<code>-<set>" -> its subject and source file in SOURCE_ROOT. */
export const PAPERS: Record<string, { subject: BiSubjectKey; file: string }> = {
  "2026-110-D": { subject: "maths", file: "2026_Mathematics_110_SetD.pdf" },
  "2026-112-A": { subject: "science", file: "2026_Science_112_SetA.pdf" },
  "2026-111-A": { subject: "social", file: "2026_SocialScience_111_SetA.pdf" },
  "2025-110-B": { subject: "maths", file: "2025_Mathematics_110_SetB.pdf" },
  "2025-112-D": { subject: "science", file: "2025_Science_112_SetD.pdf" },
  "2025-111-B": { subject: "social", file: "2025_SocialScience_111_SetB.pdf" },
  "2024-110-J": { subject: "maths", file: "2024_Mathematics_110_SetJ.pdf" },
  "2024-112-I": { subject: "science", file: "2024_Science_112_SetI.pdf" },
  "2024-111-A": { subject: "social", file: "2024_SocialScience_111_SetA.pdf" },
};

/**
 * Chapters a Bihar paper may file onto: the NCERT Class 10 chapters under
 * CBSE 10's names (BSEB's Maths and Science books are NCERT's; its Social
 * Science books follow the same units), read from the NCERT ingest's
 * declarations. EXTRA_CHAPTERS adds what a paper examines that the current
 * NCERT books do not: each entry names the paper rows that needed it.
 */
export const EXTRA_CHAPTERS: Partial<Record<BiSubjectKey, Record<string, string[]>>> = {
  // BSEB Maths still examines the old NCERT Class 10 sections the rationalised
  // book dropped (Euclid's lemma, decimal expansions, division algorithm,
  // cross-multiplication, the quadratic formula, area of a triangle, complementary
  // angles, Pythagoras and areas of similar triangles, frustums, conversion of
  // solids, ogives, constructions) and Class 9 geometry (chords, cyclic
  // quadrilaterals, parallelograms, the mid-point theorem). Names are the old
  // NCERT section titles.
  maths: {
    "Real Numbers": ["Euclid's Division Lemma", "Decimal Expansions of Rational Numbers"],
    Polynomials: ["Division Algorithm for Polynomials"],
    "Pair of Linear Equations in Two Variables": ["Cross-Multiplication Method", "Equations Reducible to a Pair of Linear Equations"],
    "Quadratic Equations": ["Quadratic Formula"],
    Triangles: ["Pythagoras Theorem", "Areas of Similar Triangles", "Angle Bisector Theorem", "Centres of a Triangle"],
    Circles: ["Chords and their Distance from the Centre", "Angle Subtended by an Arc at a Point", "Cyclic Quadrilaterals"],
    Quadrilaterals: ["Properties of a Parallelogram", "Special Parallelograms", "The Mid-point Theorem"],
    "Heron's Formula": ["Area of a Triangle by Heron's Formula", "Areas of Triangles and Quadrilaterals"],
    "Coordinate Geometry": ["Area of a Triangle", "The Cartesian Plane"],
    "Introduction to Trigonometry": ["Trigonometric Ratios of Complementary Angles"],
    "Areas Related to Circles": ["Perimeter and Area of a Circle", "Areas of Combinations of Plane Figures"],
    "Surface Areas and Volumes": ["Conversion of Solid from One Shape to Another", "Frustum of a Cone", "Surface Area and Volume of a Single Solid"],
    Statistics: ["Graphical Representation of Cumulative Frequency Distribution", "Mean, Median and Mode of Ungrouped Data"],
    Constructions: ["Division of a Line Segment", "Construction of Tangents to a Circle", "Construction of Similar Triangles"],
  },
  // BSEB Science still examines the three chapters the rationalised NCERT book
  // dropped (periodic classification, sources of energy, management of natural
  // resources) and the dropped sections on the motor, the generator and
  // electromagnetic induction, and evolution. Chapter and subtopic names are
  // the old NCERT Class 10 titles. It also asks the odd Class 9 question on the
  // cell (2025 Science B21).
  science: {
    "Life Processes": ["The Cell and its Organelles"],
    "Magnetic Effects of Electric Current": ["Electromagnetic Induction", "Electric Motor", "Electric Generator"],
    Heredity: ["Evolution and Evidence for Evolution"],
    "Periodic Classification of Elements": ["Early Attempts at Classification", "Mendeleev's Periodic Table", "The Modern Periodic Table", "Trends in the Modern Periodic Table"],
    "Sources of Energy": ["Conventional Sources of Energy", "Non-conventional Sources of Energy", "Environmental Consequences"],
    "Management of Natural Resources": ["Why Manage Our Resources", "Forests and Wildlife", "Water for All", "Coal and Petroleum"],
  },
  // BSEB Social Science has its own books: History adds socialism, Indo-China,
  // livelihoods and urbanisation; Political Science keeps popular struggles and
  // the challenges to democracy; Economics adds national income, financial
  // institutions and employment; Geography adds a Bihar unit and map study;
  // and there is a fifth subject, Disaster Management. Each is filed under
  // the BSEB chapter title.
  social: {
    "Nationalism in India": ["Early Nationalism and the Partition of Bengal"],
    Development: ["Types of Economy", "Functions of an Economy", "Infrastructure and Economic Development"],
    "Socialism and Communism": ["The Russian Revolution", "Socialism after the Revolution"],
    "Nationalist Movement in Indo-China": ["French Colonialism in Indo-China", "Vietnam's Struggle for Independence", "Laos and Cambodia"],
    "Economy and Livelihood": ["Industry and Livelihoods in India", "Labour Movement and Wage Boards"],
    "Urbanisation and Urban Life": ["Cities in Ancient India", "Growth of Colonial Cities", "Urban Administration and Planned Towns"],
    "Popular Struggles and Movements": ["Popular Struggles in Nepal and Bolivia", "Movements and Pressure Groups"],
    "Challenges to Democracy": ["Challenges to Democracy", "Conditions for the Success of Democracy"],
    "State and National Income": ["National Income and its Measurement", "Per Capita Income", "Income of Bihar"],
    "Our Financial Institutions": ["Banks in India", "Nationalisation of Banks", "Rural Credit Institutions"],
    "Employment and Services": ["Service Sector and Employment", "Employment Schemes"],
    "Geography of Bihar": ["Rivers and River Valley Projects of Bihar", "Power and Mineral Resources of Bihar", "Transport, Industry and Cities of Bihar", "Forests and Wildlife of Bihar", "Agriculture of Bihar", "Population of Bihar and India"],
    "Map Study": ["Representation of Relief"],
    "Disaster Management": ["Natural Disasters: An Introduction", "Flood and Drought", "Earthquake and Tsunami", "Life-saving Measures", "Alternative Communication Systems", "Disaster and Co-existence"],
  },
};

export function subtopicCatalog(subject: BiSubject): Map<string, string[]> {
  const out = new Map<string, string[]>();
  for (const ch of Object.values(CHAPTERS)) {
    if (ch.examId !== EXAM_ID_CBSE_10 || ch.subjectName !== subject.subjectName) continue;
    out.set(ch.chapterName, [...new Set([...(out.get(ch.chapterName) ?? []), ...ch.subtopics])]);
  }
  for (const [ch, subs] of Object.entries(EXTRA_CHAPTERS[subject.key] ?? {})) {
    out.set(ch, [...new Set([...(out.get(ch) ?? []), ...subs])]);
  }
  return out;
}

/**
 * Each subject's printed choice, read off the covers and section headings:
 * Section A objective (1 mark each, "answer any N" on the OMR sheet), Section
 * B short and long answers in blocks. A block is [section, first, last,
 * attempt any N, marks each]. /question-papers refuses a paper whose best
 * score under these rules misses `maxMarks`.
 */
export type RuleBlock = { section: "A" | "B"; first: number; last: number; attempt: number; each: number };

export const PAPER_RULES: Record<BiSubjectKey, { maxMarks: number; minutes: number; blocks: RuleBlock[] }> = {
  // 100 + 30 + 8 = 138 questions; 3 hours 15 minutes.
  maths: {
    maxMarks: 100,
    minutes: 195,
    blocks: [
      { section: "A", first: 1, last: 100, attempt: 50, each: 1 },
      { section: "B", first: 1, last: 30, attempt: 15, each: 2 },
      { section: "B", first: 31, last: 38, attempt: 4, each: 5 },
    ],
  },
  // 80 + 30 = 110 questions; 2 hours 45 minutes. Section B in three parts:
  // Physics 1-10, Chemistry 11-20, Biology 21-30.
  science: {
    maxMarks: 80,
    minutes: 165,
    blocks: [
      { section: "A", first: 1, last: 80, attempt: 40, each: 1 },
      { section: "B", first: 1, last: 8, attempt: 4, each: 2 },
      { section: "B", first: 9, last: 10, attempt: 1, each: 6 },
      { section: "B", first: 11, last: 18, attempt: 4, each: 2 },
      { section: "B", first: 19, last: 20, attempt: 1, each: 5 },
      { section: "B", first: 21, last: 28, attempt: 4, each: 2 },
      { section: "B", first: 29, last: 30, attempt: 1, each: 5 },
    ],
  },
  // 80 + 32 = 112 questions; 2 hours 45 minutes. Section B: History 1-8,
  // Political Science 9-14, Economics 15-20, Geography 21-28, Disaster
  // Management 29-32.
  social: {
    maxMarks: 80,
    minutes: 165,
    blocks: [
      { section: "A", first: 1, last: 80, attempt: 40, each: 1 },
      { section: "B", first: 1, last: 6, attempt: 3, each: 2 },
      { section: "B", first: 7, last: 8, attempt: 1, each: 4 },
      { section: "B", first: 9, last: 12, attempt: 2, each: 2 },
      { section: "B", first: 13, last: 14, attempt: 1, each: 4 },
      { section: "B", first: 15, last: 18, attempt: 2, each: 2 },
      { section: "B", first: 19, last: 20, attempt: 1, each: 4 },
      { section: "B", first: 21, last: 26, attempt: 3, each: 2 },
      { section: "B", first: 27, last: 28, attempt: 1, each: 4 },
      { section: "B", first: 29, last: 32, attempt: 2, each: 2 },
    ],
  },
};
