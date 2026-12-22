import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_RAR_CALCULATION_NOTE } from "./calculation";
import { CHSL_RAR_SHARES_NOTE } from "./shares";
import { CHSL_RAR_SPEED_NOTE } from "./speed";

export { CHSL_ARITHMETIC_REASONING_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-reasoning/arithmetic-reasoning/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-rar-` here and `chslrar-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/arithmetic-reasoning.ts). Order matches `subtopicOrder`.
 */
export const CHSL_ARITHMETIC_REASONING_NOTES: Record<string, SubtopicNote> = {
  "chsl-rar-calculation": CHSL_RAR_CALCULATION_NOTE,
  "chsl-rar-shares": CHSL_RAR_SHARES_NOTE,
  "chsl-rar-speed": CHSL_RAR_SPEED_NOTE,
};

export const CHSL_ARITHMETIC_REASONING_SLUGS = Object.keys(CHSL_ARITHMETIC_REASONING_NOTES);
