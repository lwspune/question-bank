import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_NS_DIVISIBILITY_NOTE } from "./divisibility";
import { RRB_NS_FACTORS_NOTE } from "./factors";
import { RRB_NS_APPLICATIONS_NOTE } from "./applications";

export { RRB_NUMBER_SYSTEM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-maths/number-system/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-ns-` here and `rrbns-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/number-system.ts). Order matches `subtopicOrder`.
 */
export const RRB_NUMBER_SYSTEM_NOTES: Record<string, SubtopicNote> = {
  "rrb-ns-divisibility": RRB_NS_DIVISIBILITY_NOTE,
  "rrb-ns-factors": RRB_NS_FACTORS_NOTE,
  "rrb-ns-applications": RRB_NS_APPLICATIONS_NOTE,
};

export const RRB_NUMBER_SYSTEM_SLUGS = Object.keys(RRB_NUMBER_SYSTEM_NOTES);
