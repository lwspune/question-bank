import type { SubtopicNote } from "@/app/notes/_types";
import { MT_SS_GR_GENDER_NOTE } from "./gender";
import { MT_SS_GR_CASTE_NOTE } from "./caste";

export { MT_SS_GR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-10-social-science/gender-religion-and-caste/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mtx-gr-` here and `mtxgr-` on concept slugs.
 *
 * 2 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MT_SS_GR_NOTES: Record<string, SubtopicNote> = {
  "mtx-gr-gender": MT_SS_GR_GENDER_NOTE,
  "mtx-gr-caste": MT_SS_GR_CASTE_NOTE,
};

export const MT_SS_GR_SLUGS = Object.keys(MT_SS_GR_NOTES);
