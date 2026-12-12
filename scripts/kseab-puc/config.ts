// Config for the Karnataka II PUC (Class 12) BOARD PYQ ingestion.
//
// ── SOURCE ────────────────────────────────────────────────────────────────────
// KSEAB (Karnataka School Examination and Assessment Board) posts each sitting's
// question papers AND its own "Scheme of Evaluation" (model answers) on the II
// PUC student corner:
//   https://dpue-exam.karnataka.gov.in/kseabdpueqpue/QueEnkStdCorner2027.aspx
// The site keeps only the latest cycle (the 2025 papers are gone, and the
// Internet Archive never saved them; checked 2026-12-04). Files are saved under
// their own names in SOURCE_ROOT: <code>_QP_EX<n>_<label>.pdf for the paper,
// <code>_MP_EX<n>_<label>.pdf for the scheme. The <label> 2027 is the cycle the
// page now serves (2026-27); the papers are the 2025-26 cycle's, sat in 2026.
//
// ── SCOPE (owner, 2026-12-04) ─────────────────────────────────────────────────
// The pilot of six state boards: 2026 Exam 1 (March) and Exam 2 (April-May),
// Physics (33), Chemistry (34), Mathematics (35), Biology (36). Two different
// papers a subject. Part E of the Physics and Biology papers is printed for
// visually-challenged students only (it replaces diagram questions), so it is
// LEFT OUT; Chemistry (its numerical problems) and Mathematics print a regular
// Part E every candidate answers, which is kept.
//
// ── LANGUAGE ──────────────────────────────────────────────────────────────────
// Each paper prints Kannada, then English. ENGLISH ONLY (owner, 2026-12-04): no
// translation rows. The Kannada text layer is a legacy font and extracts as
// garbage; read the English pages.
//
// ── ANSWERS ───────────────────────────────────────────────────────────────────
// KSEAB's scheme of evaluation is the key. Every MCQ is first solved blind (the
// scheme unread), then compared with the scheme; each disagreement is settled
// by hand. Solutions are written in our own words. How the answer was checked
// goes to question_reviews (method source_key_crosscheck), never into the
// solution (owner rule 2026-11-22).
import { join } from "node:path";

export { ORG_ID, CREATED_BY } from "../practice/config";
import { CHAPTERS, EXAM_ID_CBSE_12 } from "../ncert/config";

export const SOURCE_ROOT = "C:\\Vilas\\PYQVault\\PYQs\\Karnataka_PUC\\PYQPs";
export const OUT = join(__dirname, "out"); // gitignored: rendered pages
export const DATA = join(__dirname, "data"); // committed: transcriptions + answers
export const DERIVED = join(__dirname, "derived"); // committed: the blind pass + the key as read

/** Filled by seed-exam.ts --apply. Empty means "not seeded yet" and commit refuses. */
export const EXAM_ID_KA_12 = "51d1605e-bf68-463d-8b99-869ae2792aa1";
export const EXAM_NAME_KA_12 = "Karnataka II PUC";

export type KaSubjectKey = "physics" | "chemistry" | "maths" | "biology";

export type KaSubject = {
  key: KaSubjectKey;
  /** KSEAB's subject code, the first part of its file names. */
  code: string;
  /** The DB subject name (the NCERT/CBSE name, so a chapter reads the same across boards). */
  subjectName: string;
  /** Part E is a regular section (true) or printed for visually-challenged students only. */
  regularPartE: boolean;
};

export const SUBJECTS: Record<KaSubjectKey, KaSubject> = {
  physics: { key: "physics", code: "33", subjectName: "Physics", regularPartE: false },
  chemistry: { key: "chemistry", code: "34", subjectName: "Chemistry", regularPartE: true },
  maths: { key: "maths", code: "35", subjectName: "Mathematics", regularPartE: true },
  biology: { key: "biology", code: "36", subjectName: "Biology", regularPartE: false },
};

/**
 * Chapters a Karnataka paper may file onto: the NCERT Class 12 chapters (the
 * PU board teaches from the NCERT books) under CBSE's names, read from the
 * NCERT ingest's declarations (DECLARED, not live: a subtopic shows in the DB
 * only once used). EXTRA_CHAPTERS adds what a paper examines that NCERT dropped.
 */
export const EXTRA_CHAPTERS: Partial<Record<KaSubjectKey, Record<string, string[]>>> = {
  // The rationalised NCERT book dropped this chapter; KSEAB still examines it (2025 Biology Q26, Q42).
  // Names as the Bihar lane files them, so the chapter reads the same across boards.
  biology: {
    "Strategies for Enhancement in Food Production": ["Animal Husbandry", "Plant Breeding", "Single Cell Proteins", "Tissue Culture"],
  },
};

export function subtopicCatalog(subject: KaSubject): Map<string, string[]> {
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
 * Each subject's printed choice, read off the 2026 papers (Exam 1 and Exam 2
 * print the same pattern): blocks of whole questions as [first, last, any N].
 * Everything outside a block is compulsory; an OR alternative counts once.
 * /question-papers (scripts/question-papers/build.ts) refuses a paper whose
 * best score under these rules misses `maxMarks`, so a wrong range cannot ship.
 */
export const PAPER_RULES: Record<KaSubjectKey, { maxMarks: number; minutes: number; blocks: [number, number, number][] }> = {
  // III any 5 (2 marks), IV any 5 (3), V any 3 (5), VI any 2 numerical problems (5).
  physics: { maxMarks: 70, minutes: 180, blocks: [[21, 28, 5], [29, 36, 5], [37, 41, 3], [42, 45, 2]] },
  // III any 3 (2), IV any 3 (3), V any 2 (3), VI any 4 (5), VII any 3 problems (3).
  chemistry: { maxMarks: 70, minutes: 180, blocks: [[21, 25, 3], [26, 30, 3], [31, 34, 2], [35, 40, 4], [41, 46, 3]] },
  // III any 6 (2), IV any 6 (3), V any 4 (5); Part E (Q46, Q47, each with an OR) compulsory.
  maths: { maxMarks: 80, minutes: 180, blocks: [[21, 29, 6], [30, 38, 6], [39, 45, 4]] },
  // III any 5 (2), IV any 5 (3), V any 4 (5), VI any 1 (5).
  biology: { maxMarks: 70, minutes: 180, blocks: [[21, 27, 5], [28, 34, 5], [35, 41, 4], [42, 44, 1]] },
};

/**
 * Papers with no scheme of evaluation. KSEAB keeps only the latest cycle, so
 * the 2024 and 2025 Exam 1 papers (A1-2024, X1-2025) come from board-print
 * scans hosted by selfstudys.com (2026-12-07; 2025 Biology on AglaSem Docs),
 * with no key anywhere. Their
 * MCQs are solved twice blind: derived/<id>.second.json stands in for
 * key.json, every disagreement is settled by hand, and no scheme review is
 * written (there is no scheme to review against).
 */
export const NO_SCHEME = new Set([
  "2024-33-EX1",
  "2024-34-EX1",
  "2024-35-EX1",
  "2024-36-EX1",
  "2025-33-EX1",
  "2025-34-EX1",
  "2025-35-EX1",
  "2025-36-EX1",
]);
export const hasScheme = (id: string): boolean => !NO_SCHEME.has(id);

type Rules = (typeof PAPER_RULES)[KaSubjectKey];

/** A year's printed choice where it differs from the 2026 pattern in PAPER_RULES. */
export const YEAR_RULES: Record<number, Partial<Record<KaSubjectKey, Rules>>> = {
  2024: {
    // 48 questions, 3 h 15 min: III any 5 of 9, IV any 5 of 9, V any 3 of 6, VI any 2 of 4.
    physics: { maxMarks: 70, minutes: 195, blocks: [[21, 29, 5], [30, 38, 5], [39, 44, 3], [45, 48, 2]] },
    // 49 questions, 3 h 15 min: III any 3 of 6, IV any 3 of 6, V any 2 of 4, VI any 4 of 7, VII any 3 of 6 problems.
    chemistry: { maxMarks: 70, minutes: 195, blocks: [[21, 26, 3], [27, 32, 3], [33, 36, 2], [37, 43, 4], [44, 49, 3]] },
    // 52 questions, 3 h 15 min: B any 6 of 11, C any 6 of 11, D any 4 of 8, E both (each with an OR).
    maths: { maxMarks: 80, minutes: 195, blocks: [[21, 31, 6], [32, 42, 6], [43, 50, 4]] },
    // 47 questions, 3 h 15 min: III any 5 of 8, IV any 5 of 8, V any 4 of 8, VI any 1 of 3.
    biology: { maxMarks: 70, minutes: 195, blocks: [[21, 28, 5], [29, 36, 5], [37, 44, 4], [45, 47, 1]] },
  },
};

/** The printed choice of a paper of this year and subject. */
export const rulesFor = (year: number, subject: KaSubjectKey): Rules => YEAR_RULES[year]?.[subject] ?? PAPER_RULES[subject];
