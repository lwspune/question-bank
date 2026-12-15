import type { SubtopicNote } from "@/app/notes/_types";
import { UCEED_OD_TY_MATCHING_NOTE } from "./matching";
import { UCEED_OD_TY_COUNTING_NOTE } from "./counting";
import { UCEED_OD_TY_FLIPPING_NOTE } from "./flipping";
import { UCEED_OD_TY_COMPOSITIONS_NOTE } from "./compositions";

export { UCEED_OD_TY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/uceed-design-sensitivity/typography-and-lettering/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `uco-ty-` here and `ucoty-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/uceed/notes/plans/observation-and-design-sensitivity/typography-and-lettering.ts). Order matches `subtopicOrder`.
 */
export const UCEED_OD_TY_NOTES: Record<string, SubtopicNote> = {
  "uco-ty-matching": UCEED_OD_TY_MATCHING_NOTE,
  "uco-ty-counting": UCEED_OD_TY_COUNTING_NOTE,
  "uco-ty-flipping": UCEED_OD_TY_FLIPPING_NOTE,
  "uco-ty-compositions": UCEED_OD_TY_COMPOSITIONS_NOTE,
};

export const UCEED_OD_TY_SLUGS = Object.keys(UCEED_OD_TY_NOTES);
