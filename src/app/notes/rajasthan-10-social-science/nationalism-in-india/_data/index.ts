import type { SubtopicNote } from "@/app/notes/_types";
import { RT_SS_NI_WAR_NOTE } from "./war";
import { RT_SS_NI_STRANDS_NOTE } from "./strands";
import { RT_SS_NI_CIVIL_NOTE } from "./civil";
import { RT_SS_NI_BELONGING_NOTE } from "./belonging";

export { RT_SS_NI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-10-social-science/nationalism-in-india/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rtx-ni-` here and `rtxni-` on concept slugs.
 *
 * 4 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RT_SS_NI_NOTES: Record<string, SubtopicNote> = {
  "rtx-ni-war": RT_SS_NI_WAR_NOTE,
  "rtx-ni-strands": RT_SS_NI_STRANDS_NOTE,
  "rtx-ni-civil": RT_SS_NI_CIVIL_NOTE,
  "rtx-ni-belonging": RT_SS_NI_BELONGING_NOTE,
};

export const RT_SS_NI_SLUGS = Object.keys(RT_SS_NI_NOTES);
