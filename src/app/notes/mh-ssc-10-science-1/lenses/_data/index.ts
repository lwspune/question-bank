import type { SubtopicNote } from "@/app/notes/_types";
import { SSC_S1_LN_IMAGES_NOTE } from "./images";
import { SSC_S1_LN_FORMULA_NOTE } from "./formula";
import { SSC_S1_LN_EYE_NOTE } from "./eye";
import { SSC_S1_LN_USES_NOTE } from "./uses";

export { SSC_S1_LN_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-ssc-10-science-1/lenses/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ss1-ln-` here and `ss1ln-` on concept slugs.
 *
 * 4 pages, one per textbook section, in book order.
 * Order matches `subtopicOrder`.
 */
export const SSC_S1_LN_NOTES: Record<string, SubtopicNote> = {
  "ss1-ln-images": SSC_S1_LN_IMAGES_NOTE,
  "ss1-ln-formula": SSC_S1_LN_FORMULA_NOTE,
  "ss1-ln-eye": SSC_S1_LN_EYE_NOTE,
  "ss1-ln-uses": SSC_S1_LN_USES_NOTE,
};

export const SSC_S1_LN_SLUGS = Object.keys(SSC_S1_LN_NOTES);
