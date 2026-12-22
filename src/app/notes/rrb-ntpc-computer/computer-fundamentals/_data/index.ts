import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_CF_CHARACTERISTICS_NOTE } from "./characteristics";
import { RRB_CF_GENERATIONS_NOTE } from "./generations";

export { RRB_COMPUTER_FUNDAMENTALS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-computer/computer-fundamentals/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-cf-` here and `rrbcf-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/computer-fundamentals.ts). Order matches `subtopicOrder`.
 */
export const RRB_COMPUTER_FUNDAMENTALS_NOTES: Record<string, SubtopicNote> = {
  "rrb-cf-characteristics": RRB_CF_CHARACTERISTICS_NOTE,
  "rrb-cf-generations": RRB_CF_GENERATIONS_NOTE,
};

export const RRB_COMPUTER_FUNDAMENTALS_SLUGS = Object.keys(RRB_COMPUTER_FUNDAMENTALS_NOTES);
