import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_RA_BASICS_NOTE } from "./basics";
import { RRU_RA_PROPORTION_NOTE } from "./proportion";
import { RRU_RA_PROPORTIONALS_NOTE } from "./proportionals";
import { RRU_RA_CHANGING_NOTE } from "./changing";
import { RRU_RA_PARTNERSHIP_NOTE } from "./partnership";

export { RRU_RATIO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-maths/ratio/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `rru-ra-` here and `rrura-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/ratio.ts). Order matches `subtopicOrder`.
 */
export const RRU_RATIO_NOTES: Record<string, SubtopicNote> = {
  "rru-ra-basics": RRU_RA_BASICS_NOTE,
  "rru-ra-proportion": RRU_RA_PROPORTION_NOTE,
  "rru-ra-proportionals": RRU_RA_PROPORTIONALS_NOTE,
  "rru-ra-changing": RRU_RA_CHANGING_NOTE,
  "rru-ra-partnership": RRU_RA_PARTNERSHIP_NOTE,
};

export const RRU_RATIO_SLUGS = Object.keys(RRU_RATIO_NOTES);
