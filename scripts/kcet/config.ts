/**
 * KCET lane constants. README.md has the method; lib.ts the pure core.
 */
import { existsSync } from "node:fs";
import { join } from "node:path";

export { ORG_ID, CREATED_BY } from "../practice/config";
import { CATALOG as JEE } from "../jee-adv/config";

/** The exams.name of the row every KCET question hangs off. */
export const EXAM_NAME = "KCET";

/** Sources (examgoal/, official/) and cut figures (figures/<paper>/) live outside the repo. */
export const ROOT = "C:/Vilas/PYQVault/PYQs/KCET";
export const DATA = join(__dirname, "data");

/** A question's figure: figures/<paper>/Q<nn>.png, .jpg when over 1 MB. */
export const figurePath = (paper: string, n: number) => {
  const stem = join(ROOT, "figures", paper, `Q${String(n).padStart(2, "0")}`);
  return existsSync(`${stem}.jpg`) ? `${stem}.jpg` : `${stem}.png`;
};

/**
 * KEA prints 16 versions of each subject's booklet (A1-D4), the same questions in a different
 * order, options unchanged. The ExamGOAL copy we read follows one of them; matching its answer
 * sequence against KEA's key columns names which (2022 Mathematics: 53 of 60 agree with A3,
 * every other column under 21). A row's printed number is that version's.
 *
 * null: ExamGOAL's copy follows no version. Its 2026 papers are re-sorted by chapter, and KEA's
 * 2026 versions shuffle the options too (columns A1 and A2 count different numbers of each
 * option), so no KEA column can be lined up with it; those papers are keyed from two blind
 * readings (ours and ExamGOAL's printed key) instead.
 */
export const VERSION: Record<string, string | null> = {
  "2022-chemistry": "C2",
  "2022-mathematics": "A3",
  "2022-physics": "D2",
  "2023-chemistry": "B2",
  "2023-mathematics": "D2",
  "2023-physics": "C2",
  "2024-chemistry": "A2",
  "2024-mathematics": "A1",
  "2024-physics": "C4",
  "2025-chemistry": "D4",
  "2025-mathematics": "A1",
  "2025-physics": "D4",
  "2026-chemistry": null,
  "2026-mathematics": null,
  "2026-physics": null,
};

/**
 * Chapters: JEE Mains' names (as JEE Advanced uses them), so the engineering exams' maps line
 * up, plus the NCERT chapters KCET asks and JEE Mains' list has no home for (KCET follows the
 * Karnataka PUC syllabus, which is NCERT's). A transcription naming any other chapter is refused.
 */
export const CATALOG = {
  Mathematics: [...JEE.Maths, "Sets", "Linear Inequalities", "Mathematical Induction", "Linear Programming"],
  Physics: [...JEE.Physics],
  Chemistry: [...JEE.Chemistry, "States of Matter", "Redox Reactions"],
} as const satisfies Record<string, readonly string[]>;
