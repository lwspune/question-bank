// Config for the Rajasthan Board Class 10 (RBSE / BSER Secondary) BOARD PYQ ingestion.
//
// ── SOURCE ────────────────────────────────────────────────────────────────────
// BSER (Board of Secondary Education, Rajasthan, Ajmer) posts no past papers.
// The papers here are the board's print (paper code S-<n>, Hindi then English
// on every question) hosted by selfstudys.com (`/sitepdfs/<id>`): scans for
// 2023, 2025 and 2026, and for 2024 the board's own typeset pages saved as
// images (QR code, footers, no answers written in). Downloaded under the
// owner's standing OK for board-print scans and saved under our own names in
// SOURCE_ROOT.
//
// ── SCOPE (owner, 2026-12-07) ─────────────────────────────────────────────────
// 2023-2026 Secondary exams, Mathematics (S-09), Science (S-07) and Social
// Science (S-08, the whole paper, filed as CBSE 10's one Social Science
// subject). BSER prints one paper per subject (no sets). English only: the
// English half of each question is transcribed, no translation rows. Where the
// two languages differ, the paper says the Hindi version is valid; that
// difference is a Note in the solution.
//
// ── ANSWERS ───────────────────────────────────────────────────────────────────
// BSER publishes no key. Every MCQ is SOLVED here (derived/<id>.blind.json
// `answers`); some scans carry a reader's pen ticks, read into `ticks` as a
// second reading, never a key. A stored answer that differs from the blind
// pass or a tick needs a hand-settled entry in data/<id>.settled.json.
// How an answer was got never goes into a solution (owner rule 2026-11-22).
import { join } from "node:path";

export { ORG_ID, CREATED_BY } from "../practice/config";
import { CHAPTERS, EXAM_ID_CBSE_10 } from "../ncert/config";
import { EXTRA_CHAPTERS as BIHAR_EXTRA } from "../bseb-matric/config";

export const SOURCE_ROOT = "C:\\Vilas\\PYQVault\\PYQs\\RBSE_10\\PYQPs";
export const DATA = join(__dirname, "data"); // committed: the solved papers + settled disputes
export const DERIVED = join(__dirname, "derived"); // committed: the blind pass + the ticks as read
export const FIGURES = join(__dirname, "figures"); // committed: the cropped figures (crop.py)

/** Filled by seed-exam.ts --apply. Empty means "not seeded yet" and commit refuses. */
export const EXAM_ID_RJ_10 = "1616184f-0099-493c-a1de-7efdeaaede43";
export const EXAM_NAME_RJ_10 = "Rajasthan Board Class 10";

export type RbseSubjectKey = "maths" | "science" | "social";

export type RbseSubject = {
  key: RbseSubjectKey;
  /** The DB subject name (CBSE 10's, so a chapter reads the same across boards). */
  subjectName: string;
};

export const SUBJECTS: Record<RbseSubjectKey, RbseSubject> = {
  maths: { key: "maths", subjectName: "Mathematics" },
  science: { key: "science", subjectName: "Science" },
  social: { key: "social", subjectName: "Social Science" },
};

/** Paper id "<year>-<code>" -> its subject and source file in SOURCE_ROOT. */
export const PAPERS: Record<string, { subject: RbseSubjectKey; file: string }> = {
  "2026-S09": { subject: "maths", file: "2026_Mathematics_S09.pdf" },
  "2026-S07": { subject: "science", file: "2026_Science_S07.pdf" },
  "2026-S08": { subject: "social", file: "2026_SocialScience_S08.pdf" },
  "2025-S09": { subject: "maths", file: "2025_Mathematics_S09.pdf" },
  "2025-S07": { subject: "science", file: "2025_Science_S07.pdf" },
  "2025-S08": { subject: "social", file: "2025_SocialScience_S08.pdf" },
  "2024-S09": { subject: "maths", file: "2024_Mathematics_S09.pdf" },
  "2024-S07": { subject: "science", file: "2024_Science_S07.pdf" },
  "2024-S08": { subject: "social", file: "2024_SocialScience_S08.pdf" },
  "2023-S09": { subject: "maths", file: "2023_Mathematics_S09.pdf" },
  "2023-S07": { subject: "science", file: "2023_Science_S07.pdf" },
  "2023-S08": { subject: "social", file: "2023_SocialScience_S08.pdf" },
};

/**
 * Chapters an RBSE paper may file onto: the NCERT Class 10 chapters (BSER
 * teaches from the NCERT books) under CBSE 10's names, plus the old NCERT
 * chapters and sections the rationalised books dropped, shared with the Bihar
 * Class 10 lane (scripts/bseb-matric/config.ts), which state boards still
 * examine. Bihar's own Geography of Bihar is left out.
 */
export const EXTRA_CHAPTERS: Partial<Record<RbseSubjectKey, Record<string, string[]>>> = mergeExtras(
  {
    maths: BIHAR_EXTRA.maths,
    science: BIHAR_EXTRA.science,
    social: Object.fromEntries(Object.entries(BIHAR_EXTRA.social ?? {}).filter(([ch]) => ch !== "Geography of Bihar")),
  },
  {}
);

function mergeExtras(
  a: Partial<Record<RbseSubjectKey, Record<string, string[]>>>,
  b: Partial<Record<RbseSubjectKey, Record<string, string[]>>>
): Partial<Record<RbseSubjectKey, Record<string, string[]>>> {
  const out: Partial<Record<RbseSubjectKey, Record<string, string[]>>> = {};
  for (const key of ["maths", "science", "social"] as RbseSubjectKey[]) {
    const merged: Record<string, string[]> = { ...(a[key] ?? {}) };
    for (const [ch, subs] of Object.entries(b[key] ?? {})) merged[ch] = [...new Set([...(merged[ch] ?? []), ...subs])];
    if (Object.keys(merged).length) out[key] = merged;
  }
  return out;
}

export function subtopicCatalog(subject: RbseSubject): Map<string, string[]> {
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

/** Q1's multiple-choice parts, as each paper prints them (filled in as each paper is read). */
const MCQ_COUNT: Record<string, number> = {
  "2026-maths": 18,
  "2026-science": 18,
  "2026-social": 18,
  "2025-maths": 18,
  "2025-science": 18,
  "2025-social": 18,
  "2024-maths": 15,
  "2024-science": 15,
  "2024-social": 15,
  "2023-maths": 12,
  "2023-science": 12,
  "2023-social": 12,
};

export const expectMcqFor = (year: number, subject: string): number | undefined => MCQ_COUNT[`${year}-${subject}`];

/**
 * The printed maximum and time, off each cover (80 marks, 3 hours 15 minutes).
 * Every question is compulsory; the later questions each offer an OR (one side
 * is answered), so the best score is the sum of every row that is not an OR
 * alternative.
 */
export const PAPER_RULES: Record<RbseSubjectKey, { maxMarks: number; minutes: number }> = {
  maths: { maxMarks: 80, minutes: 195 },
  science: { maxMarks: 80, minutes: 195 },
  social: { maxMarks: 80, minutes: 195 },
};
