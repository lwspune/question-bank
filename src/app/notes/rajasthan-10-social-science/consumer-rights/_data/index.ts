import type { SubtopicNote } from "@/app/notes/_types";
import { RT_SS_CR_MARKETPLACE_NOTE } from "./marketplace";
import { RT_SS_CR_MOVEMENT_NOTE } from "./movement";
import { RT_SS_CR_RIGHTS_NOTE } from "./rights";

export { RT_SS_CR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-10-social-science/consumer-rights/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rtx-cr-` here and `rtxcr-` on concept slugs.
 *
 * 3 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RT_SS_CR_NOTES: Record<string, SubtopicNote> = {
  "rtx-cr-marketplace": RT_SS_CR_MARKETPLACE_NOTE,
  "rtx-cr-movement": RT_SS_CR_MOVEMENT_NOTE,
  "rtx-cr-rights": RT_SS_CR_RIGHTS_NOTE,
};

export const RT_SS_CR_SLUGS = Object.keys(RT_SS_CR_NOTES);
