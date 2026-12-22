import type { SubtopicNote } from "@/app/notes/_types";
import { RT_SS_SI_ACTIVITIES_NOTE } from "./activities";
import { RT_SS_SI_GDP_NOTE } from "./gdp";
import { RT_SS_SI_INDIA_NOTE } from "./india";
import { RT_SS_SI_ORGANISED_NOTE } from "./organised";
import { RT_SS_SI_OWNERSHIP_NOTE } from "./ownership";

export { RT_SS_SI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-10-social-science/sectors-of-the-indian-economy/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rtx-si-` here and `rtxsi-` on concept slugs.
 *
 * 5 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RT_SS_SI_NOTES: Record<string, SubtopicNote> = {
  "rtx-si-activities": RT_SS_SI_ACTIVITIES_NOTE,
  "rtx-si-gdp": RT_SS_SI_GDP_NOTE,
  "rtx-si-india": RT_SS_SI_INDIA_NOTE,
  "rtx-si-organised": RT_SS_SI_ORGANISED_NOTE,
  "rtx-si-ownership": RT_SS_SI_OWNERSHIP_NOTE,
};

export const RT_SS_SI_SLUGS = Object.keys(RT_SS_SI_NOTES);
