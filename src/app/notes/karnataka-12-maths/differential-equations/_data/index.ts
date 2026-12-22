import type { SubtopicNote } from "@/app/notes/_types";
import { KA_MA_DE_ORDER_NOTE } from "./order";
import { KA_MA_DE_SOLUTIONS_NOTE } from "./solutions";
import { KA_MA_DE_SEPARABLE_NOTE } from "./separable";
import { KA_MA_DE_LINEAR_NOTE } from "./linear";

export { KA_MA_DE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-12-maths/differential-equations/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kam-de-` here and `kamde-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KA_MA_DE_NOTES: Record<string, SubtopicNote> = {
  "kam-de-order": KA_MA_DE_ORDER_NOTE,
  "kam-de-solutions": KA_MA_DE_SOLUTIONS_NOTE,
  "kam-de-separable": KA_MA_DE_SEPARABLE_NOTE,
  "kam-de-linear": KA_MA_DE_LINEAR_NOTE,
};

export const KA_MA_DE_SLUGS = Object.keys(KA_MA_DE_NOTES);
