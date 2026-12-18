import type { SubtopicNote } from "@/app/notes/_types";
import { UP_CH_AM_STRUCTURE_NOTE } from "./structure";
import { UP_CH_AM_CLASSIFICATION_NOTE } from "./classification";
import { UP_CH_AM_NOMENCLATURE_NOTE } from "./nomenclature";
import { UP_CH_AM_PREPARATION_NOTE } from "./preparation";
import { UP_CH_AM_PHYSICAL_NOTE } from "./physical";
import { UP_CH_AM_REACTIONS_NOTE } from "./reactions";
import { UP_CH_AM_DIAZOTISATION_NOTE } from "./diazotisation";
import { UP_CH_AM_DIAZONIUM_NOTE } from "./diazonium";

export { UP_CH_AM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-12-chemistry/amines/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `upc-am-` here and `upcam-` on concept slugs.
 *
 * 8 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UP_CH_AM_NOTES: Record<string, SubtopicNote> = {
  "upc-am-structure": UP_CH_AM_STRUCTURE_NOTE,
  "upc-am-classification": UP_CH_AM_CLASSIFICATION_NOTE,
  "upc-am-nomenclature": UP_CH_AM_NOMENCLATURE_NOTE,
  "upc-am-preparation": UP_CH_AM_PREPARATION_NOTE,
  "upc-am-physical": UP_CH_AM_PHYSICAL_NOTE,
  "upc-am-reactions": UP_CH_AM_REACTIONS_NOTE,
  "upc-am-diazotisation": UP_CH_AM_DIAZOTISATION_NOTE,
  "upc-am-diazonium": UP_CH_AM_DIAZONIUM_NOTE,
};

export const UP_CH_AM_SLUGS = Object.keys(UP_CH_AM_NOTES);
