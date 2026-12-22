import type { SubtopicNote } from "@/app/notes/_types";
import { RJ_CH_AM_STRUCTURE_NOTE } from "./structure";
import { RJ_CH_AM_CLASSIFICATION_NOTE } from "./classification";
import { RJ_CH_AM_NOMENCLATURE_NOTE } from "./nomenclature";
import { RJ_CH_AM_PREPARATION_NOTE } from "./preparation";
import { RJ_CH_AM_REACTIONS_NOTE } from "./reactions";
import { RJ_CH_AM_DIAZOTISATION_NOTE } from "./diazotisation";
import { RJ_CH_AM_DIAZONIUM_NOTE } from "./diazonium";

export { RJ_CH_AM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-12-chemistry/amines/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rjc-am-` here and `rjcam-` on concept slugs.
 *
 * 7 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RJ_CH_AM_NOTES: Record<string, SubtopicNote> = {
  "rjc-am-structure": RJ_CH_AM_STRUCTURE_NOTE,
  "rjc-am-classification": RJ_CH_AM_CLASSIFICATION_NOTE,
  "rjc-am-nomenclature": RJ_CH_AM_NOMENCLATURE_NOTE,
  "rjc-am-preparation": RJ_CH_AM_PREPARATION_NOTE,
  "rjc-am-reactions": RJ_CH_AM_REACTIONS_NOTE,
  "rjc-am-diazotisation": RJ_CH_AM_DIAZOTISATION_NOTE,
  "rjc-am-diazonium": RJ_CH_AM_DIAZONIUM_NOTE,
};

export const RJ_CH_AM_SLUGS = Object.keys(RJ_CH_AM_NOTES);
