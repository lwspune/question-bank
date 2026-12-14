import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCG_AT_PERCENTAGES_NOTE } from "./percentages";
import { MPSCG_AT_PROFIT_NOTE } from "./profit";
import { MPSCG_AT_INTEREST_NOTE } from "./interest";
import { MPSCG_AT_RATIO_NOTE } from "./ratio";
import { MPSCG_AT_AVERAGES_NOTE } from "./averages";
import { MPSCG_AT_WORK_NOTE } from "./work";
import { MPSCG_AT_SPEED_NOTE } from "./speed";
import { MPSCG_AT_NUMBERS_NOTE } from "./numbers";
import { MPSCG_AT_SIMPLIFICATION_NOTE } from "./simplification";
import { MPSCG_AT_MENSURATION_NOTE } from "./mensuration";

export { MPSCG_ARITHMETIC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-group-b-c-reasoning/arithmetic/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscg-at-` here and `mpscgat-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/gbc/arithmetic.ts). Order matches `subtopicOrder`.
 */
export const MPSCG_ARITHMETIC_NOTES: Record<string, SubtopicNote> = {
  "mpscg-at-percentages": MPSCG_AT_PERCENTAGES_NOTE,
  "mpscg-at-profit": MPSCG_AT_PROFIT_NOTE,
  "mpscg-at-interest": MPSCG_AT_INTEREST_NOTE,
  "mpscg-at-ratio": MPSCG_AT_RATIO_NOTE,
  "mpscg-at-averages": MPSCG_AT_AVERAGES_NOTE,
  "mpscg-at-work": MPSCG_AT_WORK_NOTE,
  "mpscg-at-speed": MPSCG_AT_SPEED_NOTE,
  "mpscg-at-numbers": MPSCG_AT_NUMBERS_NOTE,
  "mpscg-at-simplification": MPSCG_AT_SIMPLIFICATION_NOTE,
  "mpscg-at-mensuration": MPSCG_AT_MENSURATION_NOTE,
};

export const MPSCG_ARITHMETIC_SLUGS = Object.keys(MPSCG_ARITHMETIC_NOTES);
