import type { SubtopicNote } from "@/app/notes/_types";
import { UCEED_OD_VD_DIFFERENCES_NOTE } from "./differences";
import { UCEED_OD_VD_PARTS_NOTE } from "./parts";
import { UCEED_OD_VD_TURNS_NOTE } from "./turns";
import { UCEED_OD_VD_MOTION_NOTE } from "./motion";

export { UCEED_OD_VD_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/uceed-design-sensitivity/visual-detail/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `uco-vd-` here and `ucovd-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/uceed/notes/plans/observation-and-design-sensitivity/visual-detail.ts). Order matches `subtopicOrder`.
 */
export const UCEED_OD_VD_NOTES: Record<string, SubtopicNote> = {
  "uco-vd-differences": UCEED_OD_VD_DIFFERENCES_NOTE,
  "uco-vd-parts": UCEED_OD_VD_PARTS_NOTE,
  "uco-vd-turns": UCEED_OD_VD_TURNS_NOTE,
  "uco-vd-motion": UCEED_OD_VD_MOTION_NOTE,
};

export const UCEED_OD_VD_SLUGS = Object.keys(UCEED_OD_VD_NOTES);
