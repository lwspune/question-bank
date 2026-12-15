import type { SubtopicNote } from "@/app/notes/_types";
import { UCEED_OD_CC_SHAPES_NOTE } from "./shapes";
import { UCEED_OD_CC_OBJECTS_NOTE } from "./objects";
import { UCEED_OD_CC_TYPES_NOTE } from "./types";

export { UCEED_OD_CC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/uceed-design-sensitivity/counting-in-compositions/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `uco-cc-` here and `ucocc-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/uceed/notes/plans/observation-and-design-sensitivity/counting-in-compositions.ts). Order matches `subtopicOrder`.
 */
export const UCEED_OD_CC_NOTES: Record<string, SubtopicNote> = {
  "uco-cc-shapes": UCEED_OD_CC_SHAPES_NOTE,
  "uco-cc-objects": UCEED_OD_CC_OBJECTS_NOTE,
  "uco-cc-types": UCEED_OD_CC_TYPES_NOTE,
};

export const UCEED_OD_CC_SLUGS = Object.keys(UCEED_OD_CC_NOTES);
