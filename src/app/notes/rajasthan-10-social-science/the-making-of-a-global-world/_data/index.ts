import type { SubtopicNote } from "@/app/notes/_types";
import { RT_SS_GW_CATTLE_NOTE } from "./cattle";
import { RT_SS_GW_WARS_NOTE } from "./wars";
import { RT_SS_GW_REBUILDING_NOTE } from "./rebuilding";

export { RT_SS_GW_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-10-social-science/the-making-of-a-global-world/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rtx-gw-` here and `rtxgw-` on concept slugs.
 *
 * 3 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RT_SS_GW_NOTES: Record<string, SubtopicNote> = {
  "rtx-gw-cattle": RT_SS_GW_CATTLE_NOTE,
  "rtx-gw-wars": RT_SS_GW_WARS_NOTE,
  "rtx-gw-rebuilding": RT_SS_GW_REBUILDING_NOTE,
};

export const RT_SS_GW_SLUGS = Object.keys(RT_SS_GW_NOTES);
