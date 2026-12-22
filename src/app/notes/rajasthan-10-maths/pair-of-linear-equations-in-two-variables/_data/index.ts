import type { SubtopicNote } from "@/app/notes/_types";
import { RT_MA_PL_GRAPHICAL_NOTE } from "./graphical";
import { RT_MA_PL_RATIOS_NOTE } from "./ratios";
import { RT_MA_PL_SUBSTITUTION_NOTE } from "./substitution";
import { RT_MA_PL_ELIMINATION_NOTE } from "./elimination";

export { RT_MA_PL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-10-maths/pair-of-linear-equations-in-two-variables/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rtm-pl-` here and `rtmpl-` on concept slugs.
 *
 * 4 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RT_MA_PL_NOTES: Record<string, SubtopicNote> = {
  "rtm-pl-graphical": RT_MA_PL_GRAPHICAL_NOTE,
  "rtm-pl-ratios": RT_MA_PL_RATIOS_NOTE,
  "rtm-pl-substitution": RT_MA_PL_SUBSTITUTION_NOTE,
  "rtm-pl-elimination": RT_MA_PL_ELIMINATION_NOTE,
};

export const RT_MA_PL_SLUGS = Object.keys(RT_MA_PL_NOTES);
