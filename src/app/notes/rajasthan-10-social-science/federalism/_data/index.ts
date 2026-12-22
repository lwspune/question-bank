import type { SubtopicNote } from "@/app/notes/_types";
import { RT_SS_FE_MEANING_NOTE } from "./meaning";
import { RT_SS_FE_LISTS_NOTE } from "./lists";
import { RT_SS_FE_PRACTICE_NOTE } from "./practice";
import { RT_SS_FE_LOCAL_NOTE } from "./local";

export { RT_SS_FE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-10-social-science/federalism/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rtx-fe-` here and `rtxfe-` on concept slugs.
 *
 * 4 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RT_SS_FE_NOTES: Record<string, SubtopicNote> = {
  "rtx-fe-meaning": RT_SS_FE_MEANING_NOTE,
  "rtx-fe-lists": RT_SS_FE_LISTS_NOTE,
  "rtx-fe-practice": RT_SS_FE_PRACTICE_NOTE,
  "rtx-fe-local": RT_SS_FE_LOCAL_NOTE,
};

export const RT_SS_FE_SLUGS = Object.keys(RT_SS_FE_NOTES);
