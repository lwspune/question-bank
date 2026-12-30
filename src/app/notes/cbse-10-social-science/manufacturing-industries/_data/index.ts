import type { SubtopicNote } from "@/app/notes/_types";
import { CT_SS_MI_IMPORTANCE_NOTE } from "./importance";
import { CT_SS_MI_CLASSIFICATION_NOTE } from "./classification";
import { CT_SS_MI_AGRO_NOTE } from "./agro";
import { CT_SS_MI_MINERAL_NOTE } from "./mineral";
import { CT_SS_MI_POLLUTION_NOTE } from "./pollution";

export { CT_SS_MI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-10-social-science/manufacturing-industries/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `ctx-mi-` here and `ctxmi-` on concept slugs.
 *
 * 5 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CT_SS_MI_NOTES: Record<string, SubtopicNote> = {
  "ctx-mi-importance": CT_SS_MI_IMPORTANCE_NOTE,
  "ctx-mi-classification": CT_SS_MI_CLASSIFICATION_NOTE,
  "ctx-mi-agro": CT_SS_MI_AGRO_NOTE,
  "ctx-mi-mineral": CT_SS_MI_MINERAL_NOTE,
  "ctx-mi-pollution": CT_SS_MI_POLLUTION_NOTE,
};

export const CT_SS_MI_SLUGS = Object.keys(CT_SS_MI_NOTES);
