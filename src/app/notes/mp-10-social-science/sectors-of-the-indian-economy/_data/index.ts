import type { SubtopicNote } from "@/app/notes/_types";
import { MT_SS_SI_ACTIVITIES_NOTE } from "./activities";
import { MT_SS_SI_EMPLOYMENT_NOTE } from "./employment";
import { MT_SS_SI_ORGANISED_NOTE } from "./organised";

export { MT_SS_SI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-10-social-science/sectors-of-the-indian-economy/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mtx-si-` here and `mtxsi-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MT_SS_SI_NOTES: Record<string, SubtopicNote> = {
  "mtx-si-activities": MT_SS_SI_ACTIVITIES_NOTE,
  "mtx-si-employment": MT_SS_SI_EMPLOYMENT_NOTE,
  "mtx-si-organised": MT_SS_SI_ORGANISED_NOTE,
};

export const MT_SS_SI_SLUGS = Object.keys(MT_SS_SI_NOTES);
