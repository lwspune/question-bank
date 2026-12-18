import type { SubtopicNote } from "@/app/notes/_types";
import { UP_CH_SS_CLASSIFICATION_NOTE } from "./classification";
import { UP_CH_SS_LATTICES_NOTE } from "./lattices";
import { UP_CH_SS_ATOMS_NOTE } from "./atoms";
import { UP_CH_SS_CLOSE_PACKING_NOTE } from "./close-packing";
import { UP_CH_SS_EFFICIENCY_NOTE } from "./efficiency";
import { UP_CH_SS_DENSITY_NOTE } from "./density";
import { UP_CH_SS_DEFECTS_NOTE } from "./defects";

export { UP_CH_SS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-12-chemistry/the-solid-state/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `upc-ss-` here and `upcss-` on concept slugs.
 *
 * 7 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UP_CH_SS_NOTES: Record<string, SubtopicNote> = {
  "upc-ss-classification": UP_CH_SS_CLASSIFICATION_NOTE,
  "upc-ss-lattices": UP_CH_SS_LATTICES_NOTE,
  "upc-ss-atoms": UP_CH_SS_ATOMS_NOTE,
  "upc-ss-close-packing": UP_CH_SS_CLOSE_PACKING_NOTE,
  "upc-ss-efficiency": UP_CH_SS_EFFICIENCY_NOTE,
  "upc-ss-density": UP_CH_SS_DENSITY_NOTE,
  "upc-ss-defects": UP_CH_SS_DEFECTS_NOTE,
};

export const UP_CH_SS_SLUGS = Object.keys(UP_CH_SS_NOTES);
