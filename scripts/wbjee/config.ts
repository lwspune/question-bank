/**
 * WBJEE lane constants. README.md has the method; lib.ts the pure core.
 */
import { existsSync } from "node:fs";
import { join } from "node:path";

export { ORG_ID, CREATED_BY } from "../practice/config";
import { CATALOG as EAPCET } from "../ap-eapcet/config";

/** The exams.name of the row every WBJEE question hangs off. */
export const EXAM_NAME = "WBJEE";

/** Whose key it is: named in an override's or a withdrawal's notice. */
export const AUTHORITY = "WBJEEB";

/** The booklets (papers/), WBJEEB's keys (keys/) and cut figures (figures/<paper>/) live outside the repo. */
export const ROOT = "C:/Vilas/PYQVault/PYQs/WBJEE";
export const DATA = join(__dirname, "data");

/** A question's figure: figures/<paper>/Q<nn>.png, .jpg when over 1 MB. */
export const figurePath = (paper: string, n: number) => {
  const stem = join(ROOT, "figures", paper, `Q${String(n).padStart(2, "0")}`);
  return existsSync(`${stem}.jpg`) ? `${stem}.jpg` : `${stem}.png`;
};

/** The two papers of a sitting: Mathematics (75 q) and Physics + Chemistry (80 q), 2 hours each. */
export type PaperKind = "maths" | "pc";

/**
 * Each paper's sections in printed order: subject, category, and the last question number.
 * Category 1: +1, -1/4, one option correct. Category 2: +2, -1/2, one option correct.
 * Category 3: +2, one or more correct, 2 x ticked / correct with no wrong tick, 0 otherwise.
 */
export const SECTIONS: Record<PaperKind, readonly { subject: string; category: 1 | 2 | 3; to: number }[]> = {
  maths: [
    { subject: "Mathematics", category: 1, to: 50 },
    { subject: "Mathematics", category: 2, to: 65 },
    { subject: "Mathematics", category: 3, to: 75 },
  ],
  pc: [
    { subject: "Physics", category: 1, to: 30 },
    { subject: "Physics", category: 2, to: 35 },
    { subject: "Physics", category: 3, to: 40 },
    { subject: "Chemistry", category: 1, to: 70 },
    { subject: "Chemistry", category: 2, to: 75 },
    { subject: "Chemistry", category: 3, to: 80 },
  ],
};

/**
 * Every paper we hold, with the booklet set whose numbering it follows in WBJEEB's final key
 * (keys/<year>_final_key.pdf, read by keyparse.py into data/key-<year>.json).
 *
 * null: no key was published (2019, 2020), so the answers are our own (keyFromAnswers).
 * 2022-2024: the booklet prints its set (2022 "A"; 2023 and 2024 the square, Set A in the key's
 * legend). 2025 prints no set mark: it is the set our blind solve agrees with (compare.py).
 */
export const PAPERS: Record<string, { set: "A" | "B" | "C" | "D" | null }> = {
  "2019-maths": { set: null },
  "2019-pc": { set: null },
  "2020-maths": { set: null },
  "2020-pc": { set: null },
  "2022-maths": { set: "A" },
  "2022-pc": { set: "A" },
  "2023-maths": { set: "A" },
  "2023-pc": { set: "A" },
  "2024-maths": { set: "A" },
  "2024-pc": { set: "A" },
  "2025-maths": { set: "A" },
  "2025-pc": { set: "B" },
};

/**
 * Chapters: the EAPCET catalog (JEE Mains' names plus the NCERT and state-board chapters KCET
 * and EAPCET needed). WBJEE follows the West Bengal Class 11-12 syllabus, NCERT's in substance.
 */
export const CATALOG = {
  Mathematics: [...EAPCET.Mathematics],
  Physics: [...EAPCET.Physics],
  Chemistry: [...EAPCET.Chemistry],
} as const satisfies Record<string, readonly string[]>;
