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

export const SOURCE_ROOT = "C:\\Vilas\\LWS_Pune\\Karnataka_PUC\\PYQPs";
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
export const EXTRA_CHAPTERS: Partial<Record<KaSubjectKey, Record<string, string[]>>> = {};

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
