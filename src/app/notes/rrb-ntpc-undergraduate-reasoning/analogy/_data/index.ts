import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_RAN_LETTERS_NOTE } from "./letters";
import { RRU_RAN_SHIFTS_NOTE } from "./shifts";
import { RRU_RAN_TRIADS_NOTE } from "./triads";
import { RRU_RAN_REARRANGE_NOTE } from "./rearrange";
import { RRU_RAN_NUMBERS_NOTE } from "./numbers";
import { RRU_RAN_MIXED_NOTE } from "./mixed";

export { RRU_ANALOGY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-reasoning/analogy/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `rru-ran-` here and `rruran-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/analogy.ts). Order matches `subtopicOrder`.
 */
export const RRU_ANALOGY_NOTES: Record<string, SubtopicNote> = {
  "rru-ran-letters": RRU_RAN_LETTERS_NOTE,
  "rru-ran-shifts": RRU_RAN_SHIFTS_NOTE,
  "rru-ran-triads": RRU_RAN_TRIADS_NOTE,
  "rru-ran-rearrange": RRU_RAN_REARRANGE_NOTE,
  "rru-ran-numbers": RRU_RAN_NUMBERS_NOTE,
  "rru-ran-mixed": RRU_RAN_MIXED_NOTE,
};

export const RRU_ANALOGY_SLUGS = Object.keys(RRU_ANALOGY_NOTES);
