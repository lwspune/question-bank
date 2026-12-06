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

export const SOURCE_ROOT = "C:\\Vilas\\LWS_Pune\\RBSE_12\\PYQPs";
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
};

/**
 * Chapters an RBSE paper may file onto: the NCERT Class 12 chapters (BSER
 * teaches from the NCERT books) under CBSE's names, plus the old NCERT chapters
 * and sections the rationalised books dropped, shared with the Bihar and MP
 * lanes (scripts/bseb-inter/config.ts), which state boards still examine.
 */
export const EXTRA_CHAPTERS: Partial<Record<RbseSubjectKey, Record<string, string[]>>> = BIHAR_EXTRA;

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
