// Config for the Kerala Plus Two (DHSE Kerala, Second Year Higher Secondary
// Examination) BOARD PYQ ingestion.
//
// ── SOURCE ────────────────────────────────────────────────────────────────────
// The Directorate of Higher Secondary Education's own site was unreachable
// (2026-12-07). The papers here are SCANS OF THE BOARD'S PRINT (the "SY-<code>"
// box on the cover and every page footer) hosted by selfstudys.com (2024) and
// hssreporter.com (2025, 2026; its logo is stamped on the scan, outside the
// question text), saved under our own names in SOURCE_ROOT. The DHSE's own
// answer keys ("Answer Key / Value Points", "Finalized scheme of valuation"),
// hosted on hssreporter, are in SOURCE_ROOT/keys.
//
// ── SCOPE (owner, 2026-12-07) ─────────────────────────────────────────────────
// March 2024, 2025 and 2026: Physics, Chemistry, Mathematics (Science) and
// Biology (Part A Botany + Part B Zoology, one paper of 30 + 30 scores). The
// Say/Improvement sittings are left out.
//
// ── LANGUAGE (owner, 2026-12-07: "bilingual just like MPSC") ──────────────────
// Each English page of the booklet is followed by its Malayalam page. English is
// the canonical row; the Malayalam is READ from the print and stored as its
// translation (migration 0328), never machine-translated. Solutions are English
// only. The 2026 Chemistry, Mathematics and Biology scans found carry only the
// English pages: those papers ship English-only (`mlPrinted: false`).
//
// ── ANSWERS ───────────────────────────────────────────────────────────────────
// Every MCQ is first solved BLIND (derived/<id>.blind.json), then the DHSE key
// is read into derived/<id>.key.json and compared; a stored answer that differs
// from either needs a hand-settled entry in data/<id>.settled.json. Written
// answers are our own, checked against the key's value points. How an answer
// was got never goes into a solution (owner rule 2026-11-22).
import { join } from "node:path";

export { ORG_ID, CREATED_BY } from "../practice/config";
import { CHAPTERS, EXAM_ID_CBSE_12 } from "../ncert/config";
import { EXTRA_CHAPTERS as BIHAR_EXTRA } from "../bseb-inter/config";

export const SOURCE_ROOT = "C:\\Vilas\\PYQVault\\PYQs\\Kerala_12\\PYQPs";
export const DATA = join(__dirname, "data"); // committed: the solved papers + settled disputes
export const DERIVED = join(__dirname, "derived"); // committed: the blind pass + the key as read
export const FIGURES = join(__dirname, "figures"); // committed: the cropped figures (crop.py)

/** Filled by seed-exam.ts --apply. Empty means "not seeded yet" and commit refuses. */
export const EXAM_ID_KL_12 = "ff6e094e-3a35-4d7a-95fe-ff34c214f34a";
export const EXAM_NAME_KL_12 = "Kerala Plus Two";

export type KlSubjectKey = "physics" | "chemistry" | "maths" | "biology";

export type KlSubject = {
  key: KlSubjectKey;
  /** The DB subject name (the NCERT/CBSE name: Kerala's Plus Two teaches the NCERT books). */
  subjectName: string;
};

export const SUBJECTS: Record<KlSubjectKey, KlSubject> = {
  physics: { key: "physics", subjectName: "Physics" },
  chemistry: { key: "chemistry", subjectName: "Chemistry" },
  maths: { key: "maths", subjectName: "Mathematics" },
  biology: { key: "biology", subjectName: "Biology" },
};

/** Paper id "<year>-<code>" -> its subject and source file(s) in SOURCE_ROOT. */
export const PAPERS: Record<string, { subject: KlSubjectKey; files: string[] }> = {
  "2024-524": { subject: "physics", files: ["2024_Physics_SY524.pdf"] },
  "2024-525": { subject: "chemistry", files: ["2024_Chemistry_SY525.pdf"] },
  "2024-527": { subject: "maths", files: ["2024_Mathematics_SY527.pdf"] },
  "2024-526": { subject: "biology", files: ["2024_Biology_SY526.pdf"] },
  "2025-424": { subject: "physics", files: ["2025_Physics_SY424.pdf"] },
  "2025-425": { subject: "chemistry", files: ["2025_Chemistry_SY425.pdf"] },
  "2025-427": { subject: "maths", files: ["2025_Mathematics_SY427.pdf"] },
  "2025-426": { subject: "biology", files: ["2025_Biology_SY426.pdf"] },
  "2026-224": { subject: "physics", files: ["2026_Physics_SY224.pdf"] },
  "2026-225": { subject: "chemistry", files: ["2026_Chemistry_SY225.pdf"] },
  "2026-227": { subject: "maths", files: ["2026_Mathematics_SY227.pdf"] },
  "2026-226": { subject: "biology", files: ["2026_Biology_SY226_Botany.pdf", "2026_Biology_SY226_Zoology.pdf"] },
};

/** The printed maximum and writing time (every paper: 60 scores, 2 hours plus 15 minutes' cool-off). */
export const MAX_SCORE = 60;
export const MINUTES = 120;

/** Chapters the state boards teach beyond the current NCERT books (shared with Bihar). */
export function subtopicCatalog(subject: KlSubject): Map<string, string[]> {
  const out = new Map<string, string[]>();
  for (const ch of Object.values(CHAPTERS)) {
    if (ch.examId !== EXAM_ID_CBSE_12 || ch.subjectName !== subject.subjectName) continue;
    out.set(ch.chapterName, [...new Set([...(out.get(ch.chapterName) ?? []), ...ch.subtopics])]);
  }
  for (const [ch, subs] of Object.entries(BIHAR_EXTRA[subject.key] ?? {})) {
    out.set(ch, [...new Set([...(out.get(ch) ?? []), ...subs])]);
  }
  return out;
}
