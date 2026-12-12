// Config for the Bihar Board Class 12 (BSEB Intermediate, Science) BOARD PYQ ingestion.
//
// ── SOURCE ────────────────────────────────────────────────────────────────────
// BSEB (Bihar School Examination Board) posts no past papers: its site carries
// only next year's model papers. The papers here are SCANS OF THE BOARD'S PRINT
// (subject code, set letter, booklet serial number on the cover) hosted by
// selfstudys.com (`/sitepdfs/<id>`, listed on
// selfstudys.com/books/bihar/state-books/class-12th/{2025/56127,2026/58447}).
// Each download was OK'd by the owner (2026-12-05/06) and saved under our own
// names in SOURCE_ROOT. Rejected: 2026 Biology Set A (pages 3-22 retyped, a
// transcription) and 2025 Maths Set A (the scan stops at Q100).
//
// ── SCOPE (owner, 2026-12-04) ─────────────────────────────────────────────────
// 2025 + 2026 annual exams (February), Physics (117), Chemistry (118),
// Mathematics (121), Biology (119). Ten sets (A-J) are printed a subject; ONE
// set each is ingested. English only: the booklet prints Hindi then English for
// every question; no translation rows.
//
// ── ANSWERS ───────────────────────────────────────────────────────────────────
// BSEB released a set-wise key for 2026 (28 Feb 2026, objections to 6 March) on
// its roll-number objection portal; no copy is open (searched 2026-12-05), and
// third-party keys are not the board's. So every MCQ is SOLVED here. The scans
// carry a reader's pen ticks on many MCQs: they are read into
// derived/<id>.ticks.json as a second reading, never as a key. Every MCQ where
// our answer and a tick differ is settled by hand (data/<id>.settled.json).
// How an answer was got never goes into a solution (owner rule 2026-11-22).
import { join } from "node:path";

export { ORG_ID, CREATED_BY } from "../practice/config";
import { CHAPTERS, EXAM_ID_CBSE_12 } from "../ncert/config";

export const SOURCE_ROOT = "C:\\Vilas\\PYQVault\\PYQs\\Bihar_Board_12\\PYQPs";
export const OUT = join(__dirname, "out"); // gitignored: rendered pages
export const DATA = join(__dirname, "data"); // committed: transcriptions + answers
export const DERIVED = join(__dirname, "derived"); // committed: the blind pass + the ticks as read

/** Filled by seed-exam.ts --apply. Empty means "not seeded yet" and commit refuses. */
export const EXAM_ID_BR_12 = "d1606b01-c5ea-484f-88dc-bb31cfa32a64";
export const EXAM_NAME_BR_12 = "Bihar Board Class 12";

export type BiSubjectKey = "physics" | "chemistry" | "maths" | "biology";

export type BiSubject = {
  key: BiSubjectKey;
  /** BSEB's subject code, printed on the cover (Maths prints "121/327"). */
  code: string;
  /** The DB subject name (the NCERT/CBSE name, so a chapter reads the same across boards). */
  subjectName: string;
};

export const SUBJECTS: Record<BiSubjectKey, BiSubject> = {
  physics: { key: "physics", code: "117", subjectName: "Physics" },
  chemistry: { key: "chemistry", code: "118", subjectName: "Chemistry" },
  maths: { key: "maths", code: "121", subjectName: "Mathematics" },
  biology: { key: "biology", code: "119", subjectName: "Biology" },
};

/** Paper id "<year>-<code>-<set>" -> its subject and source file in SOURCE_ROOT. */
export const PAPERS: Record<string, { subject: BiSubjectKey; file: string }> = {
  "2026-117-A": { subject: "physics", file: "2026_Physics_117_SetA.pdf" },
  "2026-118-A": { subject: "chemistry", file: "2026_Chemistry_118_SetA.pdf" },
  "2026-121-A": { subject: "maths", file: "2026_Mathematics_121_SetA.pdf" },
  "2026-119-B": { subject: "biology", file: "2026_Biology_119_SetB.pdf" },
  "2025-117-D": { subject: "physics", file: "2025_Physics_117_SetD.pdf" },
  "2025-118-D": { subject: "chemistry", file: "2025_Chemistry_118_SetD.pdf" },
  "2025-121-E": { subject: "maths", file: "2025_Mathematics_121_SetE.pdf" },
  "2025-119-F": { subject: "biology", file: "2025_Biology_119_SetF.pdf" },
  // Round 2 (owner, 2026-12-06: two more years). selfstudys scans of the board's
  // print. 2023 Physics and 2023 Biology have no open scan (every copy found was
  // retyped, and selfstudys' 2023 "Physics Set A" is a school sent-up paper), so
  // Physics takes 2022 instead and Biology stays at 2024.
  "2024-117-A": { subject: "physics", file: "2024_Physics_117_SetA.pdf" },
  "2024-118-D": { subject: "chemistry", file: "2024_Chemistry_118_SetD.pdf" },
  "2024-121-D": { subject: "maths", file: "2024_Mathematics_121_SetD.pdf" },
  "2024-119-F": { subject: "biology", file: "2024_Biology_119_SetF.pdf" },
  "2023-118-F": { subject: "chemistry", file: "2023_Chemistry_118_SetF.pdf" },
  "2023-121-E": { subject: "maths", file: "2023_Mathematics_121_SetE.pdf" },
  "2022-117-I": { subject: "physics", file: "2022_Physics_117_SetI.pdf" },
};

/**
 * Chapters a Bihar paper may file onto: the NCERT Class 12 chapters (BSEB
 * teaches from the NCERT books) under CBSE's names, read from the NCERT
 * ingest's declarations. EXTRA_CHAPTERS adds what a paper examines that NCERT
 * dropped.
 */
export const EXTRA_CHAPTERS: Partial<Record<BiSubjectKey, Record<string, string[]>>> = {
  // BSEB still examines what the rationalised NCERT Physics book dropped:
  // communication systems (2026 A29, A55, A69, B1, B10), transistors and logic
  // gates (A2, B11, B20) and the meter bridge / potentiometer (B22). Subtopic
  // names follow the old NCERT section titles; the meter bridge name is ISC's.
  physics: {
    "Communication Systems": ["Elements of a Communication System", "Propagation of Electromagnetic Waves", "Modulation"],
    "Semiconductor Electronics: Materials, Devices and Simple Circuits": ["Junction Transistor", "Logic Gates"],
    "Current Electricity": ["Meter Bridge and Potentiometer"],
  },
  // BSEB Maths still examines the old NCERT sections the rationalised book
  // dropped: binary operations (2026 A70, A97), the plane (A92-A95, B28),
  // tangents (A30) and the binomial distribution (B38). Names are the old
  // NCERT section titles; "Tangents and Normals" is UP Board's.
  maths: {
    "Relations and Functions": ["Binary Operations"],
    "Three Dimensional Geometry": ["Plane", "Angle Between Two Planes", "Distance of a Point from a Plane", "Angle Between a Line and a Plane"],
    "Application of Derivatives": ["Tangents and Normals"],
    Probability: ["Random Variables and their Probability Distributions", "Bernoulli Trials and Binomial Distribution"],
  },
  // BSEB Chemistry still examines the six chapters the rationalised NCERT book
  // dropped (2026 Set A opens on unit cells and packing). Chapter and subtopic
  // names are the old NCERT Class 12 titles. No "[Outdated]" mark (the CBSE 12
  // PYQ convention): for a Bihar student these chapters are on the syllabus.
  chemistry: {
    "The Solid State": [
      "General Characteristics of Solid State",
      "Amorphous and Crystalline Solids",
      "Classification of Crystalline Solids",
      "Crystal Lattices and Unit Cells",
      "Number of Atoms in a Unit Cell",
      "Close Packed Structures",
      "Packing Efficiency",
      "Calculations Involving Unit Cell Dimensions",
      "Imperfections in Solids",
      "Electrical Properties",
      "Magnetic Properties",
    ],
    "Surface Chemistry": [
      "Adsorption",
      "Catalysis",
      "Colloids",
      "Classification of Colloids",
      "Preparation of Colloids",
      "Purification of Colloidal Solutions",
      "Properties of Colloidal Solutions",
      "Emulsions",
      "Colloids Around Us",
    ],
    "General Principles and Processes of Isolation of Elements": [
      "Occurrence of Metals",
      "Concentration of Ores",
      "Extraction of Crude Metal from Concentrated Ore",
      "Thermodynamic Principles of Metallurgy",
      "Electrochemical Principles of Metallurgy",
      "Oxidation Reduction",
      "Refining",
      "Uses of Aluminium, Copper, Zinc and Iron",
    ],
    "The p-Block Elements": [
      "Group 15 Elements",
      "Dinitrogen",
      "Ammonia",
      "Oxides of Nitrogen",
      "Nitric Acid",
      "Phosphorus",
      "Phosphorus Halides",
      "Oxoacids of Phosphorus",
      "Group 16 Elements",
      "Dioxygen",
      "Ozone",
      "Sulphur",
      "Sulphur Dioxide",
      "Sulphuric Acid",
      "Group 17 Elements",
      "Chlorine",
      "Hydrogen Chloride",
      "Oxoacids of Halogens",
      "Interhalogen Compounds",
      "Group 18 Elements",
    ],
    Polymers: [
      "Classification of Polymers",
      "Types of Polymerisation Reactions",
      "Molecular Mass of Polymers",
      "Biodegradable Polymers",
      "Polymers of Commercial Importance",
    ],
    "Chemistry in Everyday Life": [
      "Drugs and their Classification",
      "Drug-Target Interaction",
      "Therapeutic Action of Different Classes of Drugs",
      "Chemicals in Food",
      "Cleansing Agents",
    ],
  },
  // BSEB Biology still examines the old NCERT chapters on food production
  // (2026 Set B: B10, the explant of tissue culture), reproduction in organisms
  // (2025 Set F: A1, A3, A21, A54, A69), environmental issues (A2, A31, B15,
  // B21) and succession (A51), and 2025 Set F reaches into Class 11 (A27, A28
  // chlorophyll and C4; A29 gymnosperms; A30 abscisic acid; A39 the word
  // "biology") and economic botany (A15, A18, A41, B7). Old NCERT section titles,
  // except "Economically Important Plants", which NCERT never had.
  biology: {
    "Strategies for Enhancement in Food Production": ["Animal Husbandry", "Plant Breeding", "Single Cell Proteins", "Tissue Culture"],
    "Reproduction in Organisms": ["Life Span", "Asexual Reproduction", "Sexual Reproduction"],
    "Environmental Issues": ["Air Pollution and Its Control", "Water Pollution and Its Control", "Ozone Depletion in the Stratosphere"],
    Ecosystem: ["Ecological Succession"],
    "Photosynthesis in Higher Plants": ["Photosynthetic Pigments", "The C4 Pathway"],
    "Plant Growth and Development": ["Plant Growth Regulators"],
    "Plant Kingdom": ["Gymnosperms"],
    "The Living World": ["What is Living?"],
    "Plants and Human Welfare": ["Economically Important Plants"],
  },
};

export function subtopicCatalog(subject: BiSubject): Map<string, string[]> {
  const out = new Map<string, string[]>();
  for (const ch of Object.values(CHAPTERS)) {
    if (ch.examId !== EXAM_ID_CBSE_12 || ch.subjectName !== subject.subjectName) continue;
    out.set(ch.chapterName, [...new Set([...(out.get(ch.chapterName) ?? []), ...ch.subtopics])]);
  }
  for (const [ch, subs] of Object.entries(EXTRA_CHAPTERS[subject.key] ?? {})) {
    out.set(ch, [...new Set([...(out.get(ch) ?? []), ...subs])]);
  }
  return out;
}

/**
 * Each subject's printed choice, read off the covers and section headings:
 * Section A objective (1 mark each, "answer any N"; the first N marked on the
 * OMR are evaluated), Section B short then long answers. A block is
 * [section, first, last, attempt any N, marks each]. /question-papers refuses
 * a paper whose best score under these rules misses `maxMarks`.
 */
export type RuleBlock = { section: "A" | "B"; first: number; last: number; attempt: number; each: number };

export const PAPER_RULES: Record<BiSubjectKey, { maxMarks: number; minutes: number; blocks: RuleBlock[] }> = {
  // 70 + 20 + 6 = 96 questions; 3 hours 15 minutes.
  physics: {
    maxMarks: 70,
    minutes: 195,
    blocks: [
      { section: "A", first: 1, last: 70, attempt: 35, each: 1 },
      { section: "B", first: 1, last: 20, attempt: 10, each: 2 },
      { section: "B", first: 21, last: 26, attempt: 3, each: 5 },
    ],
  },
  chemistry: {
    maxMarks: 70,
    minutes: 195,
    blocks: [
      { section: "A", first: 1, last: 70, attempt: 35, each: 1 },
      { section: "B", first: 1, last: 20, attempt: 10, each: 2 },
      { section: "B", first: 21, last: 26, attempt: 3, each: 5 },
    ],
  },
  biology: {
    maxMarks: 70,
    minutes: 195,
    blocks: [
      { section: "A", first: 1, last: 70, attempt: 35, each: 1 },
      { section: "B", first: 1, last: 20, attempt: 10, each: 2 },
      { section: "B", first: 21, last: 26, attempt: 3, each: 5 },
    ],
  },
  // 100 + 30 + 8 = 138 questions.
  maths: {
    maxMarks: 100,
    minutes: 195,
    blocks: [
      { section: "A", first: 1, last: 100, attempt: 50, each: 1 },
      { section: "B", first: 1, last: 30, attempt: 15, each: 2 },
      { section: "B", first: 31, last: 38, attempt: 4, each: 5 },
    ],
  },
};
