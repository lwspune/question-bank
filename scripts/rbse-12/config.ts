// Config for the Rajasthan Board Class 12 (RBSE / BSER Senior Secondary) BOARD PYQ ingestion.
//
// ── SOURCE ────────────────────────────────────────────────────────────────────
// BSER (Board of Secondary Education, Rajasthan, Ajmer) posts no past papers.
// The papers here are SCANS OF THE BOARD'S PRINT (paper code SS-<n>, Hindi then
// English on every question) hosted by selfstudys.com (`/sitepdfs/<id>`),
// downloaded under the owner's standing OK of 2026-12-06 for board-print scans
// and saved under our own names in SOURCE_ROOT.
//
// ── SCOPE (owner, 2026-12-06) ─────────────────────────────────────────────────
// 2025 + 2026 Senior Secondary exams, Physics (SS-40), Chemistry (SS-41),
// Mathematics (SS-15), Biology (SS-42). BSER prints one paper per subject (no
// sets). English only: the English half of each question is transcribed, no
// translation rows. Where the two languages differ, the paper itself says the
// Hindi version is valid; that difference is a Note in the solution.
//
// ── ANSWERS ───────────────────────────────────────────────────────────────────
// BSER publishes no key. Every MCQ is SOLVED here (derived/<id>.blind.json
// `answers`); some scans carry a reader's pen ticks, read into `ticks` as a
// second reading, never a key. A stored answer that differs from the blind
// pass or a tick needs a hand-settled entry in data/<id>.settled.json.
// How an answer was got never goes into a solution (owner rule 2026-11-22).
import { join } from "node:path";

export { ORG_ID, CREATED_BY } from "../practice/config";
import { CHAPTERS, EXAM_ID_CBSE_12 } from "../ncert/config";
import { EXTRA_CHAPTERS as BIHAR_EXTRA } from "../bseb-inter/config";

export const SOURCE_ROOT = "C:\\Vilas\\PYQVault\\PYQs\\RBSE_12\\PYQPs";
export const DATA = join(__dirname, "data"); // committed: the solved papers + settled disputes
export const DERIVED = join(__dirname, "derived"); // committed: the blind pass + the ticks as read
export const FIGURES = join(__dirname, "figures"); // committed: the cropped figures (crop.py)

/** Filled by seed-exam.ts --apply. Empty means "not seeded yet" and commit refuses. */
export const EXAM_ID_RJ_12 = "c872b3a7-4aa1-44c1-a4f2-0e58f63f6b57";
export const EXAM_NAME_RJ_12 = "Rajasthan Board Class 12";

export type RbseSubjectKey = "physics" | "chemistry" | "maths" | "biology";

export type RbseSubject = {
  key: RbseSubjectKey;
  /** The DB subject name (the NCERT/CBSE name, so a chapter reads the same across boards). */
  subjectName: string;
};

export const SUBJECTS: Record<RbseSubjectKey, RbseSubject> = {
  physics: { key: "physics", subjectName: "Physics" },
  chemistry: { key: "chemistry", subjectName: "Chemistry" },
  maths: { key: "maths", subjectName: "Mathematics" },
  biology: { key: "biology", subjectName: "Biology" },
};

/** Paper id "<year>-<code>" -> its subject and source file in SOURCE_ROOT. */
export const PAPERS: Record<string, { subject: RbseSubjectKey; file: string }> = {
  "2026-SS40": { subject: "physics", file: "2026_Physics_SS40.pdf" },
  "2026-SS41": { subject: "chemistry", file: "2026_Chemistry_SS41.pdf" },
  "2026-SS15": { subject: "maths", file: "2026_Mathematics_SS15.pdf" },
  "2026-SS42": { subject: "biology", file: "2026_Biology_SS42.pdf" },
  "2025-SS40": { subject: "physics", file: "2025_Physics_SS40.pdf" },
  "2025-SS41": { subject: "chemistry", file: "2025_Chemistry_SS41.pdf" },
  "2025-SS15": { subject: "maths", file: "2025_Mathematics_SS15.pdf" },
  "2025-SS42": { subject: "biology", file: "2025_Biology_SS42.pdf" },
  // Round 2 (owner, 2026-12-06: two more years). 2024 has no board print on
  // any open host (selfstudys' 2024 files are retyped copies with answers
  // written in) and 2022 has no PCMB, so the two years are 2023 (scans of the
  // print) and 2020 (the board's own typeset PDF, printed 25 Sep 2020; the
  // pre-NCERT RBSE syllabus, 30 questions, no MCQs).
  "2023-SS40": { subject: "physics", file: "2023_Physics_SS40.pdf" },
  "2023-SS41": { subject: "chemistry", file: "2023_Chemistry_SS41.pdf" },
  "2023-SS15": { subject: "maths", file: "2023_Mathematics_SS15.pdf" },
  "2023-SS42": { subject: "biology", file: "2023_Biology_SS42.pdf" },
  "2020-SS40": { subject: "physics", file: "2020_Physics_SS40.pdf" },
  "2020-SS41": { subject: "chemistry", file: "2020_Chemistry_SS41.pdf" },
  "2020-SS15": { subject: "maths", file: "2020_Mathematics_SS15.pdf" },
  "2020-SS42": { subject: "biology", file: "2020_Biology_SS42.pdf" },
};

/**
 * Chapters an RBSE paper may file onto: the NCERT Class 12 chapters (BSER
 * teaches from the NCERT books) under CBSE's names, plus the old NCERT chapters
 * and sections the rationalised books dropped, shared with the Bihar and MP
 * lanes (scripts/bseb-inter/config.ts), which state boards still examine.
 */
export const EXTRA_CHAPTERS: Partial<Record<RbseSubjectKey, Record<string, string[]>>> = mergeExtras(BIHAR_EXTRA, {
  // The pre-NCERT RBSE syllabus of 2020 also asked scattering of light and
  // nanotechnology (2020 Physics Q7, Q13) and had a stereochemistry chapter
  // (2020 Chemistry Q13, Q24); its Maths kept the area between two curves
  // and the scalar triple product (2020 Maths Q20, Q28).
  // Its Biology was the old RBSE book, Class 11 human and plant physiology
  // included (2020 Biology): chapter names are NCERT Class 11's, subtopics its
  // section titles.
  biology: {
    "Mineral Nutrition": ["Essential Mineral Elements", "Metabolism of Nitrogen"],
    "Transport in Plants": ["Plant-Water Relations"],
    "Digestion and Absorption": ["Vitamins and Nutrition"],
    "Breathing and Exchange of Gases": ["Mechanism of Breathing"],
    "Body Fluids and Circulation": ["Human Circulatory System", "Disorders of Circulatory System"],
    "Locomotion and Movement": ["Joints"],
    "Neural Control and Coordination": ["Central Neural System", "Reflex Action and Reflex Arc", "Sensory Reception and Processing"],
    "Chemical Coordination and Integration": ["Human Endocrine System"],
    Biomolecules: ["Enzymes"],
    // 2023 Biology Q3(vii), Q17: the section NCERT dropped in 2023.
    "Organisms and Populations": ["Organism and Its Environment"],
  },
  maths: {
    "Application of Integrals": ["Area Between Two Curves"],
    "Vector Algebra": ["Scalar Triple Product"],
  },
  chemistry: {
    Stereochemistry: ["Optical Isomerism", "Geometrical Isomerism", "Conformations"],
  },
  physics: {
    "Ray Optics and Optical Instruments": ["Scattering of Light"],
    "Semiconductor Electronics: Materials, Devices and Simple Circuits": ["Nanotechnology"],
  },
});

function mergeExtras(
  a: Partial<Record<RbseSubjectKey, Record<string, string[]>>>,
  b: Partial<Record<RbseSubjectKey, Record<string, string[]>>>
): Partial<Record<RbseSubjectKey, Record<string, string[]>>> {
  const out: Partial<Record<RbseSubjectKey, Record<string, string[]>>> = {};
  for (const key of ["physics", "chemistry", "maths", "biology"] as RbseSubjectKey[]) {
    const merged: Record<string, string[]> = { ...(a[key] ?? {}) };
    for (const [ch, subs] of Object.entries(b[key] ?? {})) merged[ch] = [...new Set([...(merged[ch] ?? []), ...subs])];
    if (Object.keys(merged).length) out[key] = merged;
  }
  return out;
}

export function subtopicCatalog(subject: RbseSubject): Map<string, string[]> {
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
 * Q1's multiple-choice parts: eighteen on every RBSE paper since 2024; the 2023
 * paper printed nine (twelve in Mathematics) before its fill-ins and very short
 * answers; the 2020 paper (30 questions, the pre-NCERT syllabus) printed none.
 */
export const expectMcqFor = (year: number, subject: string): number =>
  year <= 2020 ? 0 : year === 2023 ? (subject === "maths" ? 12 : 9) : 18;

/**
 * The printed maximum and time, off each cover (3 hours 15 minutes). Every
 * question is compulsory; Section C and D questions each offer an OR (one side
 * is answered), so the best score is the sum of every row that is not an OR
 * alternative.
 */
export const PAPER_RULES: Record<RbseSubjectKey, { maxMarks: number; minutes: number }> = {
  physics: { maxMarks: 56, minutes: 195 },
  chemistry: { maxMarks: 56, minutes: 195 },
  biology: { maxMarks: 56, minutes: 195 },
  maths: { maxMarks: 80, minutes: 195 },
};
