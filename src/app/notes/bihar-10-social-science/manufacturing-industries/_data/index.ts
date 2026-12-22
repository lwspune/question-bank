import type { SubtopicNote } from "@/app/notes/_types";
import { BT_SS_MI_CLASSIFICATION_NOTE } from "./classification";
import { BT_SS_MI_AGRO_NOTE } from "./agro";
import { BT_SS_MI_MINERAL_NOTE } from "./mineral";

export { BT_SS_MI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-10-social-science/manufacturing-industries/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `btx-mi-` here and `btxmi-` on concept slugs.
 *
 * 3 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BT_SS_MI_NOTES: Record<string, SubtopicNote> = {
  "btx-mi-classification": BT_SS_MI_CLASSIFICATION_NOTE,
  "btx-mi-agro": BT_SS_MI_AGRO_NOTE,
  "btx-mi-mineral": BT_SS_MI_MINERAL_NOTE,
};

export const BT_SS_MI_SLUGS = Object.keys(BT_SS_MI_NOTES);
