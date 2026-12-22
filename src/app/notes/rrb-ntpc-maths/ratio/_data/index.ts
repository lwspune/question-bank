import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_RA_BASICS_NOTE } from "./basics";
import { RRB_RA_PROPORTIONALS_NOTE } from "./proportionals";
import { RRB_RA_VARIATION_NOTE } from "./variation";
import { RRB_RA_CHANGING_NOTE } from "./changing";
import { RRB_RA_INCOME_NOTE } from "./income";
import { RRB_RA_PARTNERSHIP_NOTE } from "./partnership";

export { RRB_RATIO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-maths/ratio/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-ra-` here and `rrbra-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/ratio.ts). Order matches `subtopicOrder`.
 */
export const RRB_RATIO_NOTES: Record<string, SubtopicNote> = {
  "rrb-ra-basics": RRB_RA_BASICS_NOTE,
  "rrb-ra-proportionals": RRB_RA_PROPORTIONALS_NOTE,
  "rrb-ra-variation": RRB_RA_VARIATION_NOTE,
  "rrb-ra-changing": RRB_RA_CHANGING_NOTE,
  "rrb-ra-income": RRB_RA_INCOME_NOTE,
  "rrb-ra-partnership": RRB_RA_PARTNERSHIP_NOTE,
};

export const RRB_RATIO_SLUGS = Object.keys(RRB_RATIO_NOTES);
