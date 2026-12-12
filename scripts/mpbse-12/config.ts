// Config for the MP Board Class 12 (MPBSE Higher Secondary) BOARD PYQ ingestion.
//
// ── SOURCE ────────────────────────────────────────────────────────────────────
// MPBSE (Madhya Pradesh Board of Secondary Education) posts no past papers. The
// papers here are SCANS OF THE BOARD'S PRINT (paper code, set letter, Hindi and
// English on every question) hosted by selfstudys.com (`/sitepdfs/<id>`, listed
// on selfstudys.com's MP Board class 12 previous-year pages), downloaded under
// the owner's standing OK of 2026-12-06 for board-print scans and saved under
// our own names in SOURCE_ROOT.
//
// ── SCOPE (owner, 2026-12-04 and 2026-12-06) ──────────────────────────────────
// 2025 + 2026 annual exams (February-March), Physics, Chemistry, Mathematics
// (2025: "Higher Mathematics"), Biology. MPBSE prints a new paper code each year
// and sets A-D; ONE set (A) each. English only: the English half of each
// question is transcribed, no translation rows.
//
// ── ANSWERS ───────────────────────────────────────────────────────────────────
// MPBSE publishes no key. Every MCQ is SOLVED here (derived/<id>.blind.json
// `answers`); the scans carry a reader's pen ticks on some MCQs, read into
// `ticks` as a second reading, never a key. A stored answer that differs from
// the blind pass or a tick needs a hand-settled entry in data/<id>.settled.json.
// How an answer was got never goes into a solution (owner rule 2026-11-22).
import { join } from "node:path";

export { ORG_ID, CREATED_BY } from "../practice/config";
import { CHAPTERS, EXAM_ID_CBSE_12 } from "../ncert/config";
import { EXTRA_CHAPTERS as BIHAR_EXTRA } from "../bseb-inter/config";

export const SOURCE_ROOT = "C:\\Vilas\\PYQVault\\PYQs\\MP_Board_12\\PYQPs";
export const DATA = join(__dirname, "data"); // committed: the solved papers + settled disputes
export const DERIVED = join(__dirname, "derived"); // committed: the blind pass + the ticks as read

/** Filled by seed-exam.ts --apply. Empty means "not seeded yet" and commit refuses. */
export const EXAM_ID_MP_12 = "eda13ba0-c3ec-4939-b422-9c1d1c437b5c";
export const EXAM_NAME_MP_12 = "MP Board Class 12";

export type MpSubjectKey = "physics" | "chemistry" | "maths" | "biology";

export type MpSubject = {
  key: MpSubjectKey;
  /** The DB subject name (the NCERT/CBSE name, so a chapter reads the same across boards). */
  subjectName: string;
};

export const SUBJECTS: Record<MpSubjectKey, MpSubject> = {
  physics: { key: "physics", subjectName: "Physics" },
  chemistry: { key: "chemistry", subjectName: "Chemistry" },
  maths: { key: "maths", subjectName: "Mathematics" },
  biology: { key: "biology", subjectName: "Biology" },
};

/**
 * Paper id "<year>-<code>-<set>" -> its subject and source file in SOURCE_ROOT,
 * and how many MCQs it prints when that is not six (`mcq`).
 */
export const PAPERS: Record<string, { subject: MpSubjectKey; file: string; mcq?: number }> = {
  "2026-265307-A": { subject: "physics", file: "2026_Physics_265307_SetA.pdf" },
  "2026-265498-A": { subject: "chemistry", file: "2026_Chemistry_265498_SetA.pdf" },
  "2026-264427-A": { subject: "maths", file: "2026_Mathematics_264427_SetA.pdf" },
  "2026-265524-A": { subject: "biology", file: "2026_Biology_265524_SetA.pdf" },
  "2025-202535-A": { subject: "physics", file: "2025_Physics_202535_SetA.pdf" },
  "2025-202543-A": { subject: "chemistry", file: "2025_Chemistry_202543_SetA.pdf" },
  "2025-202504-A": { subject: "maths", file: "2025_HigherMathematics_202504_SetA.pdf" },
  "2025-202541-A": { subject: "biology", file: "2025_Biology_202541_SetA.pdf" },
  // Round 2 (owner, 2026-12-06): the same host's scans of 2024 (photos of the
  // printed paper) and 2023. 2023 Physics, Chemistry and Biology print seven MCQs (Maths six).
  "2024-I0768-A": { subject: "physics", file: "2024_Physics_I0768_SetA.pdf" },
  "2024-I0769-B": { subject: "chemistry", file: "2024_Chemistry_I0769_SetB.pdf" },
  "2024-I0770-A": { subject: "maths", file: "2024_Mathematics_I0770_SetA.pdf" },
  "2024-I0771-D": { subject: "biology", file: "2024_Biology_I0771_SetD.pdf" },
  "2023-U618-B": { subject: "physics", file: "2023_Physics_U618_SetB.pdf", mcq: 7 },
  "2023-U619-A": { subject: "chemistry", file: "2023_Chemistry_U619_SetA.pdf", mcq: 7 },
  "2023-U620-A": { subject: "maths", file: "2023_HigherMathematics_U620_SetA.pdf" },
  "2023-U621-A": { subject: "biology", file: "2023_Biology_U621_SetA.pdf", mcq: 7 },
};

/** The multiple-choice parts: six on every MP paper unless PAPERS says otherwise. */
export const mcqCountFor = (id: string): number => PAPERS[id]?.mcq ?? 6;

/**
 * Chapters an MP paper may file onto: the NCERT Class 12 chapters (MPBSE
 * teaches from the NCERT books) under CBSE's names, plus the old NCERT chapters
 * and sections the rationalised books dropped, shared with the Bihar lane
 * (scripts/bseb-inter/config.ts), which state boards still examine.
 */
export const EXTRA_CHAPTERS: Partial<Record<MpSubjectKey, Record<string, string[]>>> = BIHAR_EXTRA;

export function subtopicCatalog(subject: MpSubject): Map<string, string[]> {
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
 * The printed maximum and time, off each cover. Every question is compulsory;
 * Q6 onward each offers an OR (one side is answered), so the best score is the
 * sum of every row that is not an OR alternative.
 */
export const PAPER_RULES: Record<MpSubjectKey, { maxMarks: number; minutes: number }> = {
  physics: { maxMarks: 70, minutes: 180 },
  chemistry: { maxMarks: 70, minutes: 180 },
  biology: { maxMarks: 70, minutes: 180 },
  maths: { maxMarks: 80, minutes: 180 },
};
