// Config for the Telangana Board Class 12 (TGBIE, Intermediate Second Year,
// "Senior Inter") BOARD PYQ ingestion.
//
// ── SOURCE ────────────────────────────────────────────────────────────────────
// TGBIE posts no past papers. The papers here are SCANS OF THE BOARD'S PRINT
// (paper code on the cover, English version) hosted by Sakshi Education
// (education.sakshi.com, "Previous Papers-2025"), read under the owner's
// standing OK of 2026-12-06 for board-print scans. 2025 Physics was saved to
// SOURCE_ROOT; the other five were read in Sakshi's own viewer. Maths IIB is a
// phone photo of the print. No 2026 paper was openly available as a board-print
// scan on 2026-12-06 (Sakshi and PW stop at 2025), so 2026 is not here yet.
//
// ── SCOPE (owner, 2026-12-06) ─────────────────────────────────────────────────
// The six second-year papers of March 2025: Physics, Chemistry, Mathematics
// Paper IIA and IIB, Botany and Zoology (Paper II each). English only. Every
// question is written (Sections A, B, C: very short, short, long answers); no
// MCQs, so there is no key to compare against.
// How an answer was got never goes into a solution (owner rule 2026-11-22).
import { join } from "node:path";

export { ORG_ID, CREATED_BY } from "../practice/config";
import { CHAPTERS, EXAM_ID_CBSE_11, EXAM_ID_CBSE_12 } from "../ncert/config";
import { EXTRA_CHAPTERS as BIHAR_EXTRA } from "../bseb-inter/config";
import { TN_EXTRA } from "../tn-12/config";

export const SOURCE_ROOT = "C:\\Vilas\\LWS_Pune\\TS_12\\PYQPs";
export const DATA = join(__dirname, "data"); // committed: the solved papers

/** Filled by seed-exam.ts --apply. Empty means "not seeded yet" and commit refuses. */
export const EXAM_ID_TS_12 = "bb7069df-5027-4d2f-b4e1-da3a7036afff";
export const EXAM_NAME_TS_12 = "Telangana Board Class 12";

/** One key per printed paper: Maths and Biology print two papers each. */
export type TsPaperKind = "physics" | "chemistry" | "maths2a" | "maths2b" | "botany" | "zoology";

export type TsKind = {
  key: TsPaperKind;
  /** The DB subject name (the NCERT/CBSE name, so a chapter reads the same across boards). */
  subjectName: string;
  /** The printed paper name, in the title. */
  paperName: string;
};

export const KINDS: Record<TsPaperKind, TsKind> = {
  physics: { key: "physics", subjectName: "Physics", paperName: "Physics Paper II" },
  chemistry: { key: "chemistry", subjectName: "Chemistry", paperName: "Chemistry Paper II" },
  maths2a: { key: "maths2a", subjectName: "Mathematics", paperName: "Mathematics Paper IIA" },
  maths2b: { key: "maths2b", subjectName: "Mathematics", paperName: "Mathematics Paper IIB" },
  botany: { key: "botany", subjectName: "Biology", paperName: "Botany Paper II" },
  zoology: { key: "zoology", subjectName: "Biology", paperName: "Zoology Paper II" },
};

export const SUBJECT_NAMES = [...new Set(Object.values(KINDS).map((k) => k.subjectName))];

/** Paper id "<year>-<code>" -> its kind and where it was read. */
export const PAPERS: Record<string, { kind: TsPaperKind; source: string }> = {
  "2025-0219": { kind: "physics", source: "2025_Physics.pdf" },
  "2025-0223": { kind: "chemistry", source: "sakshi: TG Inter II yr Chemistry (EM) March 2025" },
  "2025-0266": { kind: "maths2a", source: "sakshi: TG-Sr.Inter-Maths-2A_EM.pdf" },
  "2025-0293": { kind: "maths2b", source: "sakshi: TG-Sr.Inter-Maths-2B_EM.pdf" },
  "2025-0227": { kind: "botany", source: "sakshi: TG_Inter_II yr_Botany.pdf" },
  "2025-0231": { kind: "zoology", source: "sakshi: TG_Inter_II yr_Zoology.pdf" },
  // 2024 and 2023: Sakshi's board-print scans, saved to SOURCE_ROOT (2026-12-07). 2024 Zoology and
  // Maths IIB, and 2023 Chemistry, have no open board-print scan, so they are not here.
  "2024-0219": { kind: "physics", source: "2024_Physics.pdf" },
  "2024-0223": { kind: "chemistry", source: "2024_Chemistry.pdf" },
  "2024-0227": { kind: "botany", source: "2024_Botany.pdf" },
  "2024-0266": { kind: "maths2a", source: "2024_Maths_IIA.pdf" },
  "2023-0219": { kind: "physics", source: "2023_Physics.pdf" },
  "2023-0227": { kind: "botany", source: "2023_Botany.pdf" },
  "2023-0231": { kind: "zoology", source: "2023_Zoology.pdf" },
  "2023-0266": { kind: "maths2a", source: "2023_Maths_IIA.pdf" },
  "2023-0293": { kind: "maths2b", source: "2023_Maths_IIB.pdf" },
  // 2026 (March 2026, all six): board-print scans hosted on AglaSem Docs (docs.aglasem.com,
  // "Telangana Class 12 Question Paper 2026 <Subject>"), saved to SOURCE_ROOT (2026-12-07).
  "2026-0219": { kind: "physics", source: "2026_Physics.pdf" },
  "2026-0223": { kind: "chemistry", source: "2026_Chemistry.pdf" },
  "2026-0266": { kind: "maths2a", source: "2026_Maths_IIA.pdf" },
  "2026-0293": { kind: "maths2b", source: "2026_Maths_IIB.pdf" },
  "2026-0227": { kind: "botany", source: "2026_Botany.pdf" },
  "2026-0231": { kind: "zoology", source: "2026_Zoology.pdf" },
};

/**
 * Chapters the Telangana books teach that the rationalised NCERT books dropped
 * (old NCERT Class 11 titles) or never had, on top of the shared state-board
 * extras (Bihar) and Tamil Nadu's.
 */
export const TS_EXTRA: Record<string, Record<string, string[]>> = {
  // Old NCERT sections the rationalised books dropped, examined in 2025 Q1, Q4, Q11, Q12, Q16.
  Physics: {
    "Ray Optics and Optical Instruments": ["Dispersion and Natural Phenomena"],
    "Magnetism and Matter": ["Earth's Magnetism"],
    "Wave Optics": ["Doppler Effect"],
    "Electromagnetic Induction": ["Eddy Currents"],
  },
  // Telangana Paper IIA's own chapters: quadratic expressions, partial fractions,
  // transformation of equations and the binomial theorem for a rational index.
  Mathematics: {
    "Quadratic Expressions": ["Sign of a Quadratic Expression", "Range of a Rational Expression", "Quadratic Inequations"],
    "Partial Fractions": ["Partial Fractions"],
    "Theory of Equations": ["Transformation of Equations"],
    "Binomial Theorem": ["Binomial Theorem for Rational Index"],
  },
  Biology: {
    "Transport in Plants": [
      "Means of Transport",
      "Plant-Water Relations",
      "Long Distance Transport of Water",
      "Transpiration",
      "Uptake and Transport of Mineral Nutrients",
      "Phloem Transport",
    ],
    "Mineral Nutrition": [
      "Methods to Study the Mineral Requirements of Plants",
      "Essential Mineral Elements",
      "Mechanism of Absorption of Elements",
      "Metabolism of Nitrogen",
    ],
    "Digestion and Absorption": ["Digestive System", "Digestion of Food", "Absorption of Digested Products", "Disorders of Digestive System"],
    "Human Health and Disease": ["Medical Diagnostics"],
  },
};

const BIHAR_BY_SUBJECT: Record<string, keyof typeof BIHAR_EXTRA> = { Physics: "physics", Chemistry: "chemistry", Mathematics: "maths", Biology: "biology" };
const TN_BY_SUBJECT: Record<string, keyof typeof TN_EXTRA> = { Physics: "physics", Chemistry: "chemistry", Mathematics: "maths", Biology: "biology" };

/** The chapters a subject may file onto: CBSE 11 + 12 (the Telangana syllabus spans both), plus the extras. */
export function subtopicCatalog(subjectName: string): Map<string, string[]> {
  const out = new Map<string, string[]>();
  const add = (ch: string, subs: string[]) => out.set(ch, [...new Set([...(out.get(ch) ?? []), ...subs])]);
  for (const ch of Object.values(CHAPTERS)) {
    if ((ch.examId !== EXAM_ID_CBSE_12 && ch.examId !== EXAM_ID_CBSE_11) || ch.subjectName !== subjectName) continue;
    add(ch.chapterName, ch.subtopics);
  }
  for (const src of [BIHAR_EXTRA[BIHAR_BY_SUBJECT[subjectName]] ?? {}, TN_EXTRA[TN_BY_SUBJECT[subjectName]] ?? {}, TS_EXTRA[subjectName] ?? {}]) {
    for (const [ch, subs] of Object.entries(src)) add(ch, subs);
  }
  return out;
}

const run = (first: number, last: number) => Array.from({ length: last - first + 1 }, (_, i) => `Q${first + i}`);

export type TsBlock = { refs: string[]; attempt: number };

/**
 * The printed maximum, time and choices, off each cover. Section A is
 * compulsory; Sections B and C print "Answer ANY N questions".
 */
const SCIENCE = { maxMarks: 60, minutes: 180, blocks: [{ refs: run(11, 18), attempt: 6 }, { refs: run(19, 21), attempt: 2 }] };
const MATHS = { maxMarks: 75, minutes: 180, blocks: [{ refs: run(11, 17), attempt: 5 }, { refs: run(18, 24), attempt: 5 }] };
export const PAPER_RULES: Record<TsPaperKind, { maxMarks: number; minutes: number; blocks: TsBlock[]; rows: number }> = {
  physics: { ...SCIENCE, rows: 21 },
  chemistry: { ...SCIENCE, rows: 21 },
  botany: { ...SCIENCE, rows: 21 },
  zoology: { ...SCIENCE, rows: 21 },
  maths2a: { ...MATHS, rows: 24 },
  maths2b: { ...MATHS, rows: 24 },
};

/** The printed section keys, in order. */
export const SECTIONS = ["A", "B", "C"];
