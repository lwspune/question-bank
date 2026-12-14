import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCS_MN_FIGURES_NOTE } from "./figures";
import { MPSCS_MN_FOLDING_NOTE } from "./folding";
import { MPSCS_MN_PUZZLES_NOTE } from "./puzzles";

export { MPSCS_GENERAL_MENTAL_ABILITY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-state-services-reasoning/general-mental-ability/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscs-mn-` here and `mpscsmn-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/ssp/general-mental-ability.ts). Order matches `subtopicOrder`.
 */
export const MPSCS_GENERAL_MENTAL_ABILITY_NOTES: Record<string, SubtopicNote> = {
  "mpscs-mn-figures": MPSCS_MN_FIGURES_NOTE,
  "mpscs-mn-folding": MPSCS_MN_FOLDING_NOTE,
  "mpscs-mn-puzzles": MPSCS_MN_PUZZLES_NOTE,
};

export const MPSCS_GENERAL_MENTAL_ABILITY_SLUGS = Object.keys(MPSCS_GENERAL_MENTAL_ABILITY_NOTES);
