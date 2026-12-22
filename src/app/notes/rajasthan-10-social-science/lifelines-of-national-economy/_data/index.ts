import type { SubtopicNote } from "@/app/notes/_types";
import { RT_SS_LL_ROADWAYS_NOTE } from "./roadways";
import { RT_SS_LL_WATERWAYS_NOTE } from "./waterways";
import { RT_SS_LL_COMMUNICATION_NOTE } from "./communication";

export { RT_SS_LL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-10-social-science/lifelines-of-national-economy/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rtx-ll-` here and `rtxll-` on concept slugs.
 *
 * 3 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RT_SS_LL_NOTES: Record<string, SubtopicNote> = {
  "rtx-ll-roadways": RT_SS_LL_ROADWAYS_NOTE,
  "rtx-ll-waterways": RT_SS_LL_WATERWAYS_NOTE,
  "rtx-ll-communication": RT_SS_LL_COMMUNICATION_NOTE,
};

export const RT_SS_LL_SLUGS = Object.keys(RT_SS_LL_NOTES);
