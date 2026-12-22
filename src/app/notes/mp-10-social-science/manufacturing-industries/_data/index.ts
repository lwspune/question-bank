import type { SubtopicNote } from "@/app/notes/_types";
import { MT_SS_MI_IMPORTANCE_NOTE } from "./importance";
import { MT_SS_MI_CLASSIFICATION_NOTE } from "./classification";
import { MT_SS_MI_AGRO_NOTE } from "./agro";
import { MT_SS_MI_MINERAL_NOTE } from "./mineral";
import { MT_SS_MI_POLLUTION_NOTE } from "./pollution";

export { MT_SS_MI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-10-social-science/manufacturing-industries/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mtx-mi-` here and `mtxmi-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MT_SS_MI_NOTES: Record<string, SubtopicNote> = {
  "mtx-mi-importance": MT_SS_MI_IMPORTANCE_NOTE,
  "mtx-mi-classification": MT_SS_MI_CLASSIFICATION_NOTE,
  "mtx-mi-agro": MT_SS_MI_AGRO_NOTE,
  "mtx-mi-mineral": MT_SS_MI_MINERAL_NOTE,
  "mtx-mi-pollution": MT_SS_MI_POLLUTION_NOTE,
};

export const MT_SS_MI_SLUGS = Object.keys(MT_SS_MI_NOTES);
