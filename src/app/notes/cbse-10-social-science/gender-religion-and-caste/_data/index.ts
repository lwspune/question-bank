import type { SubtopicNote } from "@/app/notes/_types";
import { CT_SS_GR_GENDER_NOTE } from "./gender";
import { CT_SS_GR_RELIGION_NOTE } from "./religion";
import { CT_SS_GR_CASTE_NOTE } from "./caste";

export { CT_SS_GR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-10-social-science/gender-religion-and-caste/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `ctx-gr-` here and `ctxgr-` on concept slugs.
 *
 * 3 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CT_SS_GR_NOTES: Record<string, SubtopicNote> = {
  "ctx-gr-gender": CT_SS_GR_GENDER_NOTE,
  "ctx-gr-religion": CT_SS_GR_RELIGION_NOTE,
  "ctx-gr-caste": CT_SS_GR_CASTE_NOTE,
};

export const CT_SS_GR_SLUGS = Object.keys(CT_SS_GR_NOTES);
