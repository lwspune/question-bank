import type { SubtopicNote } from "@/app/notes/_types";
import { BT_MA_TR_FIGURES_NOTE } from "./figures";
import { BT_MA_TR_BPT_NOTE } from "./bpt";
import { BT_MA_TR_CRITERIA_NOTE } from "./criteria";
import { BT_MA_TR_PERIMETERS_NOTE } from "./perimeters";
import { BT_MA_TR_AREAS_NOTE } from "./areas";
import { BT_MA_TR_PYTHAGORAS_NOTE } from "./pythagoras";
import { BT_MA_TR_BISECTOR_NOTE } from "./bisector";
import { BT_MA_TR_CENTRES_NOTE } from "./centres";

export { BT_MA_TR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-10-maths/triangles/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `btm-tr-` here and `btmtr-` on concept slugs.
 *
 * 8 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BT_MA_TR_NOTES: Record<string, SubtopicNote> = {
  "btm-tr-figures": BT_MA_TR_FIGURES_NOTE,
  "btm-tr-bpt": BT_MA_TR_BPT_NOTE,
  "btm-tr-criteria": BT_MA_TR_CRITERIA_NOTE,
  "btm-tr-perimeters": BT_MA_TR_PERIMETERS_NOTE,
  "btm-tr-areas": BT_MA_TR_AREAS_NOTE,
  "btm-tr-pythagoras": BT_MA_TR_PYTHAGORAS_NOTE,
  "btm-tr-bisector": BT_MA_TR_BISECTOR_NOTE,
  "btm-tr-centres": BT_MA_TR_CENTRES_NOTE,
};

export const BT_MA_TR_SLUGS = Object.keys(BT_MA_TR_NOTES);
