import type { SubtopicNote } from "@/app/notes/_types";
import { BH_MA_DE_ORDER_NOTE } from "./order";
import { BH_MA_DE_SEPARABLE_NOTE } from "./separable";
import { BH_MA_DE_HOMOGENEOUS_NOTE } from "./homogeneous";
import { BH_MA_DE_LINEAR_NOTE } from "./linear";

export { BH_MA_DE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-maths/differential-equations/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhm-de-` here and `bhmde-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_MA_DE_NOTES: Record<string, SubtopicNote> = {
  "bhm-de-order": BH_MA_DE_ORDER_NOTE,
  "bhm-de-separable": BH_MA_DE_SEPARABLE_NOTE,
  "bhm-de-homogeneous": BH_MA_DE_HOMOGENEOUS_NOTE,
  "bhm-de-linear": BH_MA_DE_LINEAR_NOTE,
};

export const BH_MA_DE_SLUGS = Object.keys(BH_MA_DE_NOTES);
