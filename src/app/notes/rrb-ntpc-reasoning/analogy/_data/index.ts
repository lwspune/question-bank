import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_RAN_LETTERS_NOTE } from "./letters";
import { RRB_RAN_PATTERNS_NOTE } from "./patterns";
import { RRB_RAN_NUMBERS_NOTE } from "./numbers";
import { RRB_RAN_CHAINS_NOTE } from "./chains";
import { RRB_RAN_SETS_NOTE } from "./sets";

export { RRB_ANALOGY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-reasoning/analogy/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-ran-` here and `rrbran-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/analogy.ts). Order matches `subtopicOrder`.
 */
export const RRB_ANALOGY_NOTES: Record<string, SubtopicNote> = {
  "rrb-ran-letters": RRB_RAN_LETTERS_NOTE,
  "rrb-ran-patterns": RRB_RAN_PATTERNS_NOTE,
  "rrb-ran-numbers": RRB_RAN_NUMBERS_NOTE,
  "rrb-ran-chains": RRB_RAN_CHAINS_NOTE,
  "rrb-ran-sets": RRB_RAN_SETS_NOTE,
};

export const RRB_ANALOGY_SLUGS = Object.keys(RRB_ANALOGY_NOTES);
