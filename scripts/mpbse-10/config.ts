// Config for the MP Board Class 10 (MPBSE High School) BOARD PYQ ingestion.
//
// ── SOURCE ────────────────────────────────────────────────────────────────────
// MPBSE (Madhya Pradesh Board of Secondary Education) posts no past papers.
// The papers here are scans of the board's print (paper code and set on the
// cover, Hindi then English on every question) hosted by selfstudys.com
// (`/sitepdfs/<id>`), downloaded under the owner's standing OK for board-print
// scans and saved under our own names in SOURCE_ROOT.
//
// ── SCOPE (owner, 2026-12-07) ─────────────────────────────────────────────────
// 2023-2026 High School exams, Mathematics, Science and Social Science (the
// whole paper, filed as CBSE 10's one Social Science subject), one set of each
// (the set the scan carries). 2026 Maths is the Standard paper. MPBSE prints a
// new paper code every year, so a paper id is "<year>-<code>-<set>". English
// only: the English half of each question is transcribed, no translation rows.
// Where the two languages differ, the paper says the Hindi version is final;
// that difference is a Note in the solution.
//
// ── ANSWERS ───────────────────────────────────────────────────────────────────
// MPBSE publishes no key. Every MCQ is SOLVED here (derived/<id>.blind.json
// `answers`); some scans carry a reader's pen ticks, read into `ticks` as a
// second reading, never a key. A stored answer that differs from the blind
// pass or a tick needs a hand-settled entry in data/<id>.settled.json.
// How an answer was got never goes into a solution (owner rule 2026-11-22).
import { join } from "node:path";

export { ORG_ID, CREATED_BY } from "../practice/config";
import { CHAPTERS, EXAM_ID_CBSE_10 } from "../ncert/config";
import { EXTRA_CHAPTERS as BIHAR_EXTRA } from "../bseb-matric/config";

export const SOURCE_ROOT = "C:\\Vilas\\PYQVault\\PYQs\\MP_Board_10\\PYQPs";
export const DATA = join(__dirname, "data"); // committed: the solved papers + settled disputes
export const DERIVED = join(__dirname, "derived"); // committed: the blind pass + the ticks as read
export const FIGURES = join(__dirname, "figures"); // committed: the cropped figures (crop.py)

/** Filled by seed-exam.ts --apply. Empty means "not seeded yet" and commit refuses. */
export const EXAM_ID_MP_10 = "52836b78-1c68-400c-a7f8-0a7412b55ffe";
export const EXAM_NAME_MP_10 = "MP Board Class 10";

export type MpSubjectKey = "maths" | "science" | "social";

export type MpSubject = {
  key: MpSubjectKey;
  /** The DB subject name (CBSE 10's, so a chapter reads the same across boards). */
  subjectName: string;
};

export const SUBJECTS: Record<MpSubjectKey, MpSubject> = {
  maths: { key: "maths", subjectName: "Mathematics" },
  science: { key: "science", subjectName: "Science" },
  social: { key: "social", subjectName: "Social Science" },
};

/** Paper id "<year>-<code>-<set>" -> its subject, source file in SOURCE_ROOT and the month it was sat. */
export const PAPERS: Record<string, { subject: MpSubjectKey; file: string; month: "February" | "March" }> = {
  // 2026: Maths 24 Feb, Science 27 Feb, Social Science 2 Mar (the revised date sheet).
  "2026-260744-A": { subject: "maths", file: "2026_Mathematics_260744_SetA.pdf", month: "February" },
  "2026-261028-A": { subject: "science", file: "2026_Science_261028_SetA.pdf", month: "February" },
  "2026-261116-A": { subject: "social", file: "2026_SocialScience_261116_SetA.pdf", month: "March" },
  // 2025: Maths 10 Mar, Social Science 13 Mar, Science 19 Mar.
  "2025-102513-A": { subject: "maths", file: "2025_Mathematics_102513_SetA.pdf", month: "March" },
  "2025-102515-A": { subject: "science", file: "2025_Science_102515_SetA.pdf", month: "March" },
  "2025-102516-A": { subject: "social", file: "2025_SocialScience_102516_SetA.pdf", month: "March" },
  // 2024: the High School exams ran 5-28 February.
  "2024-T0659-C": { subject: "maths", file: "2024_Mathematics_T0659_SetC.pdf", month: "February" },
  "2024-T0660-A": { subject: "science", file: "2024_Science_T0660_SetA.pdf", month: "February" },
  "2024-T0661-C": { subject: "social", file: "2024_SocialScience_T0661_SetC.pdf", month: "February" },
  // 2023: Social Science 7 Mar, Maths 11 Mar, Science 20 Mar.
  "2023-J509-A": { subject: "maths", file: "2023_Mathematics_J509_SetA.pdf", month: "March" },
  "2023-J510-A": { subject: "science", file: "2023_Science_J510_SetA.pdf", month: "March" },
  "2023-J511-A": { subject: "social", file: "2023_SocialScience_J511_SetA.pdf", month: "March" },
};

/**
 * Chapters an MP paper may file onto: the NCERT Class 10 chapters (MPBSE
 * teaches from the NCERT books) under CBSE 10's names, plus the old NCERT
 * chapters and sections the rationalised books dropped, shared with the Bihar
 * Class 10 lane (scripts/bseb-matric/config.ts), which state boards still
 * examine. Bihar's own Geography of Bihar is left out; MP's own freedom-struggle
 * history is added.
 */
export const EXTRA_CHAPTERS: Partial<Record<MpSubjectKey, Record<string, string[]>>> = mergeExtras(
  {
    maths: BIHAR_EXTRA.maths,
    science: BIHAR_EXTRA.science,
    social: Object.fromEntries(Object.entries(BIHAR_EXTRA.social ?? {}).filter(([ch]) => ch !== "Geography of Bihar")),
  },
  {
    // MPBSE also examines the state's own part in the freedom struggle (2026 Q1(i) Khajya Nayak, Q5(v) 1857).
    social: { "Madhya Pradesh in the Freedom Struggle": ["The Revolt of 1857 in Madhya Pradesh", "Tribal Leaders of Madhya Pradesh"] },
  }
);

function mergeExtras(
  a: Partial<Record<MpSubjectKey, Record<string, string[]>>>,
  b: Partial<Record<MpSubjectKey, Record<string, string[]>>>
): Partial<Record<MpSubjectKey, Record<string, string[]>>> {
  const out: Partial<Record<MpSubjectKey, Record<string, string[]>>> = {};
  for (const key of ["maths", "science", "social"] as MpSubjectKey[]) {
    const merged: Record<string, string[]> = { ...(a[key] ?? {}) };
    for (const [ch, subs] of Object.entries(b[key] ?? {})) merged[ch] = [...new Set([...(merged[ch] ?? []), ...subs])];
    if (Object.keys(merged).length) out[key] = merged;
  }
  return out;
}

export function subtopicCatalog(subject: MpSubject): Map<string, string[]> {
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
  "2026-maths": 6,
  "2026-science": 6,
  "2026-social": 6,
  "2025-maths": 6,
  "2025-science": 6,
  "2025-social": 6,
  "2024-maths": 6,
  "2024-science": 6,
  "2024-social": 6,
  "2023-social": 6,
  "2023-maths": 6,
  "2023-science": 8,
};

export const expectMcqFor = (year: number, subject: string): number | undefined => MCQ_COUNT[`${year}-${subject}`];

/**
 * The printed maximum and time, off each cover (75 marks, 3 hours). Every
 * question is compulsory; Q6 onward each offer an internal choice (OR, one side
 * is answered), so the best score is the sum of every row that is not an OR
 * alternative.
 */
export const PAPER_RULES: Record<MpSubjectKey, { maxMarks: number; minutes: number }> = {
  maths: { maxMarks: 75, minutes: 180 },
  science: { maxMarks: 75, minutes: 180 },
  social: { maxMarks: 75, minutes: 180 },
};
