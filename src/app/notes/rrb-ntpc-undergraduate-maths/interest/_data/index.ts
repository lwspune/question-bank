import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_IN_SIMPLE_NOTE } from "./simple";
import { RRU_IN_UNKNOWNS_NOTE } from "./unknowns";
import { RRU_IN_COMPOUND_NOTE } from "./compound";
import { RRU_IN_PERIODS_NOTE } from "./periods";

export { RRU_INTEREST_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-maths/interest/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `rru-in-` here and `rruin-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/interest.ts). Order matches `subtopicOrder`.
 */
export const RRU_INTEREST_NOTES: Record<string, SubtopicNote> = {
  "rru-in-simple": RRU_IN_SIMPLE_NOTE,
  "rru-in-unknowns": RRU_IN_UNKNOWNS_NOTE,
  "rru-in-compound": RRU_IN_COMPOUND_NOTE,
  "rru-in-periods": RRU_IN_PERIODS_NOTE,
};

export const RRU_INTEREST_SLUGS = Object.keys(RRU_INTEREST_NOTES);
