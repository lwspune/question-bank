import type { SubtopicNote } from "@/app/notes/_types";
import { BH_CH_AM_STRUCTURE_NOTE } from "./structure";
import { BH_CH_AM_CLASSIFICATION_NOTE } from "./classification";
import { BH_CH_AM_NOMENCLATURE_NOTE } from "./nomenclature";
import { BH_CH_AM_PREPARATION_NOTE } from "./preparation";
import { BH_CH_AM_REACTIONS_NOTE } from "./reactions";
import { BH_CH_AM_DIAZONIUM_NOTE } from "./diazonium";

export { BH_CH_AM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-chemistry/amines/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhc-am-` here and `bhcam-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_CH_AM_NOTES: Record<string, SubtopicNote> = {
  "bhc-am-structure": BH_CH_AM_STRUCTURE_NOTE,
  "bhc-am-classification": BH_CH_AM_CLASSIFICATION_NOTE,
  "bhc-am-nomenclature": BH_CH_AM_NOMENCLATURE_NOTE,
  "bhc-am-preparation": BH_CH_AM_PREPARATION_NOTE,
  "bhc-am-reactions": BH_CH_AM_REACTIONS_NOTE,
  "bhc-am-diazonium": BH_CH_AM_DIAZONIUM_NOTE,
};

export const BH_CH_AM_SLUGS = Object.keys(BH_CH_AM_NOTES);
