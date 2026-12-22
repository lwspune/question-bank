import type { SubtopicNote } from "@/app/notes/_types";
import { RT_MA_TR_FIGURES_NOTE } from "./figures";
import { RT_MA_TR_BPT_NOTE } from "./bpt";
import { RT_MA_TR_CRITERIA_NOTE } from "./criteria";
import { RT_MA_TR_AREAS_NOTE } from "./areas";
import { RT_MA_TR_APPLICATIONS_NOTE } from "./applications";

export { RT_MA_TR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-10-maths/triangles/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rtm-tr-` here and `rtmtr-` on concept slugs.
 *
 * 5 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RT_MA_TR_NOTES: Record<string, SubtopicNote> = {
  "rtm-tr-figures": RT_MA_TR_FIGURES_NOTE,
  "rtm-tr-bpt": RT_MA_TR_BPT_NOTE,
  "rtm-tr-criteria": RT_MA_TR_CRITERIA_NOTE,
  "rtm-tr-areas": RT_MA_TR_AREAS_NOTE,
  "rtm-tr-applications": RT_MA_TR_APPLICATIONS_NOTE,
};

export const RT_MA_TR_SLUGS = Object.keys(RT_MA_TR_NOTES);
