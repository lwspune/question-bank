// Config for the Tamil Nadu Board Class 12 (DGE Tamil Nadu, Higher Secondary
// Second Year, "+2") BOARD PYQ ingestion.
//
// ── SOURCE ────────────────────────────────────────────────────────────────────
// The Directorate of Government Examinations posts no past papers. The papers
// here are SCANS OF THE BOARD'S PRINT (paper code on every page, set A, Tamil
// above English on every question) hosted by selfstudys.com (`/sitepdfs/<id>`),
// downloaded under the owner's standing OK of 2026-12-06 for board-print scans
// and saved under our own names in SOURCE_ROOT. The selfstudys copy of 2025
// Mathematics (8312) lacks printed page 9 (Q36-Q40); that page is read from
// another scan of the same print (padasalai.info, saved as
// alt/2025_Mathematics_original_padasalai.pdf), which carries no figure.
//
// ── SCOPE (owner, 2026-12-06) ─────────────────────────────────────────────────
// 2025 + 2026 March exams: Physics, Chemistry, Mathematics and the combined
// Biology paper (Bio-Botany + Bio-Zoology, one paper of 70 marks). One set (A)
// each. English only: the English half of each question is transcribed; where
// the English print is defective the question is read from the Tamil, and the
// solution says so in a Note.
//
// ── ANSWERS ───────────────────────────────────────────────────────────────────
// The DGE publishes no key. Every MCQ is SOLVED here (derived/<id>.blind.json
// `answers`); some scans carry a reader's pen ticks on the MCQs, read into
// `ticks` as a second reading, never a key. A stored answer that differs from a
// tick needs a hand-settled entry in data/<id>.settled.json. The 2026 Biology
// scan carries a candidate's marks, about half of them wrong: not read.
// How an answer was got never goes into a solution (owner rule 2026-11-22).
import { join } from "node:path";

export { ORG_ID, CREATED_BY } from "../practice/config";
import { CHAPTERS, EXAM_ID_CBSE_12 } from "../ncert/config";
import { EXTRA_CHAPTERS as BIHAR_EXTRA } from "../bseb-inter/config";

export const SOURCE_ROOT = "C:\\Vilas\\PYQVault\\PYQs\\TN_12\\PYQPs";
export const DATA = join(__dirname, "data"); // committed: the solved papers + settled disputes
export const DERIVED = join(__dirname, "derived"); // committed: the blind pass + the ticks as read
export const FIGURES = join(__dirname, "figures"); // committed: the cropped figures (crop.py)

/** Filled by seed-exam.ts --apply. Empty means "not seeded yet" and commit refuses. */
export const EXAM_ID_TN_12 = "6e698bc3-e615-4592-9496-59a854e092d4";
export const EXAM_NAME_TN_12 = "Tamil Nadu Board Class 12";

export type TnSubjectKey = "physics" | "chemistry" | "maths" | "biology";

export type TnSubject = {
  key: TnSubjectKey;
  /** The DB subject name (the NCERT/CBSE name, so a chapter reads the same across boards). */
  subjectName: string;
};

export const SUBJECTS: Record<TnSubjectKey, TnSubject> = {
  physics: { key: "physics", subjectName: "Physics" },
  chemistry: { key: "chemistry", subjectName: "Chemistry" },
  maths: { key: "maths", subjectName: "Mathematics" },
  biology: { key: "biology", subjectName: "Biology" },
};

/** Paper id "<year>-<code>" -> its subject and source file in SOURCE_ROOT. */
export const PAPERS: Record<string, { subject: TnSubjectKey; file: string }> = {
  "2026-9017": { subject: "physics", file: "2026_Physics_9017B.pdf" },
  "2026-9022": { subject: "chemistry", file: "2026_Chemistry_9022B.pdf" },
  "2026-9012": { subject: "maths", file: "2026_Mathematics_9012A.pdf" },
  "2026-9027": { subject: "biology", file: "2026_Biology_9027A.pdf" },
  "2025-8317": { subject: "physics", file: "2025_Physics_8317A.pdf" },
  "2025-8322": { subject: "chemistry", file: "2025_Chemistry_8322A.pdf" },
  "2025-8312": { subject: "maths", file: "2025_Mathematics_8312A.pdf" },
  "2025-8327": { subject: "biology", file: "2025_Biology_8327A.pdf" },
  "2024-7417": { subject: "physics", file: "2024_Physics_7417A.pdf" },
  "2024-7422": { subject: "chemistry", file: "2024_Chemistry_7422A.pdf" },
  "2024-7412": { subject: "maths", file: "2024_Mathematics_7412A.pdf" },
  "2023-6617": { subject: "physics", file: "2023_Physics_6617A.pdf" },
  "2023-6622": { subject: "chemistry", file: "2023_Chemistry_6622A.pdf" },
  "2023-6612": { subject: "maths", file: "2023_Mathematics_6612A.pdf" },
  "2023-6627": { subject: "biology", file: "2023_Biology_6627A.pdf" },
  // 2024 Biology (7427): selfstudys' scan skips printed page 7 (Zoology Q1-3), so 2022 stood in;
  // AglaSem Docs' board-print scan is whole (2026-12-07), and 2022 stays (its rows are live).
  "2024-7427": { subject: "biology", file: "2024_Biology_7427A.pdf" },
  "2022-5927": { subject: "biology", file: "2022_Biology_5927A.pdf" },
};

/**
 * Chapters and sections the Tamil Nadu books teach that NCERT's do not (or no
 * longer do), on top of the shared state-board extras (scripts/bseb-inter).
 */
export const TN_EXTRA: Partial<Record<TnSubjectKey, Record<string, string[]>>> = {
  physics: {
    "Recent Developments in Physics": ["Nanotechnology", "Robotics", "Particle Physics", "Cosmology"],
    "Dual Nature of Radiation and Matter": ["Cathode Rays"],
    "Communication Systems": ["Fibre Optic Communication"],
    "Semiconductor Electronics: Materials, Devices and Simple Circuits": ["Oscillators"],
    "Ray Optics and Optical Instruments": ["Speed of Light"],
    "Current Electricity": ["Thermoelectric Effects"],
  },
  chemistry: {
    "Ionic Equilibrium": [
      "Acids and Bases",
      "Ionisation of Weak Acids and Bases",
      "pH Scale",
      "Common Ion Effect and Buffer Solutions",
      "Salt Hydrolysis",
      "Solubility Product",
    ],
    "The p-Block Elements": ["Group 13 Elements", "Group 14 Elements"],
    Biomolecules: ["Lipids"],
    Amines: ["Nitro Compounds"],
  },
  maths: {
    "Complex Numbers": ["Algebra of Complex Numbers", "Conjugate and Modulus", "Polar and Euler Form", "De Moivre's Theorem and Roots"],
    "Theory of Equations": [
      "Relation Between Roots and Coefficients",
      "Nature of Roots",
      "Polynomial Equations and Their Roots",
      "Reciprocal and Special Equations",
    ],
    "Conic Sections": ["Circle", "Parabola", "Ellipse", "Hyperbola", "Tangents and Normals to Conics", "Real-Life Applications of Conics"],
    "Differentials and Partial Derivatives": [
      "Linear Approximation and Differentials",
      "Limits and Continuity of Functions of Two Variables",
      "Partial Derivatives",
      "Homogeneous Functions and Euler's Theorem",
    ],
    "Discrete Mathematics": ["Mathematical Logic", "Truth Tables and Logical Equivalence"],
    "Application of Derivatives": ["Mean Value Theorems", "Indeterminate Forms and L'Hospital's Rule", "Curve Tracing"],
    Integrals: ["Reduction Formulae and Gamma Integrals"],
    Probability: ["Mean and Variance of a Random Variable", "Continuous Random Variables"],
    "Vector Algebra": ["Scalar and Vector Triple Products", "Vector Proofs in Geometry and Trigonometry"],
    Matrices: ["Rank of a Matrix"],
  },
  biology: {
    "Principles of Inheritance and Variation": ["Extranuclear Inheritance", "Blood Groups and Rh Factor"],
    "Microbes in Human Welfare": ["Bioremediation"],
    "Environmental Issues": ["Global Warming and Climate Change", "Noise Pollution", "Solid Wastes"],
    "Organisms and Populations": ["Ecological Factors and Adaptations"],
  },
};

/** The shared state-board extras and Tamil Nadu's own, merged chapter by chapter. */
export const EXTRA_CHAPTERS: Partial<Record<TnSubjectKey, Record<string, string[]>>> = (() => {
  const out: Partial<Record<TnSubjectKey, Record<string, string[]>>> = {};
  for (const key of Object.keys(SUBJECTS) as TnSubjectKey[]) {
    const merged: Record<string, string[]> = {};
    for (const src of [BIHAR_EXTRA[key] ?? {}, TN_EXTRA[key] ?? {}]) {
      for (const [ch, subs] of Object.entries(src)) merged[ch] = [...new Set([...(merged[ch] ?? []), ...subs])];
    }
    out[key] = merged;
  }
  return out;
})();

export function subtopicCatalog(subject: TnSubject): Map<string, string[]> {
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

const run = (prefix: string, first: number, last: number) => Array.from({ length: last - first + 1 }, (_, i) => `${prefix}${first + i}`);

export type TnBlock = { refs: string[]; attempt: number; compulsory?: string };

/**
 * The printed maximum, time and choices, off each cover (both years print the
 * same pattern). Part I is compulsory; Parts II and III print "Answer any N.
 * Question No. M is compulsory"; Part IV prints every question as (a) OR (b).
 * Biology is Bio-Botany then Bio-Zoology, 35 marks each, Sections 1-4 apiece
 * (Section 2 "any four", Section 3 "any three, Q19 compulsory").
 */
export const PAPER_RULES: Record<TnSubjectKey, { maxMarks: number; minutes: number; blocks: TnBlock[] }> = {
  physics: {
    maxMarks: 70,
    minutes: 180,
    blocks: [
      { refs: run("Q", 16, 24), attempt: 6, compulsory: "Q24" },
      { refs: run("Q", 25, 33), attempt: 6, compulsory: "Q33" },
    ],
  },
  chemistry: {
    maxMarks: 70,
    minutes: 180,
    blocks: [
      { refs: run("Q", 16, 24), attempt: 6, compulsory: "Q24" },
      { refs: run("Q", 25, 33), attempt: 6, compulsory: "Q33" },
    ],
  },
  maths: {
    maxMarks: 90,
    minutes: 180,
    blocks: [
      { refs: run("Q", 21, 30), attempt: 7, compulsory: "Q30" },
      { refs: run("Q", 31, 40), attempt: 7, compulsory: "Q40" },
    ],
  },
  biology: {
    maxMarks: 70,
    minutes: 180,
    blocks: [
      { refs: run("B", 9, 14), attempt: 4 },
      { refs: run("B", 15, 19), attempt: 3, compulsory: "B19" },
      { refs: run("Z", 9, 14), attempt: 4 },
      { refs: run("Z", 15, 19), attempt: 3, compulsory: "Z19" },
    ],
  },
};

/** The printed section keys, in order. */
export const SECTIONS: Record<TnSubjectKey, string[]> = {
  physics: ["I", "II", "III", "IV"],
  chemistry: ["I", "II", "III", "IV"],
  maths: ["I", "II", "III", "IV"],
  biology: ["B1", "B2", "B3", "B4", "Z1", "Z2", "Z3", "Z4"],
};

/** Biology names its sections outright. */
export const BIOLOGY_SECTION_TITLES: Record<string, string> = Object.fromEntries(
  [1, 2, 3, 4].flatMap((n) => [
    [`B${n}`, `Bio-Botany Section ${n}`],
    [`Z${n}`, `Bio-Zoology Section ${n}`],
  ])
);
