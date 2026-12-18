import type { SubtopicNote } from "@/app/notes/_types";
import { SSC_S1_GR_KEPLER_NOTE } from "./kepler";
import { SSC_S1_GR_NEWTON_NOTE } from "./newton";
import { SSC_S1_GR_WEIGHT_NOTE } from "./weight";
import { SSC_S1_GR_FREEFALL_NOTE } from "./freefall";
import { SSC_S1_GR_ESCAPE_NOTE } from "./escape";

export { SSC_S1_GR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-ssc-10-science-1/gravitation/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ss1-gr-` here and `ss1gr-` on concept slugs.
 *
 * 5 pages, one per textbook section, in book order.
 * Order matches `subtopicOrder`.
 */
export const SSC_S1_GR_NOTES: Record<string, SubtopicNote> = {
  "ss1-gr-kepler": SSC_S1_GR_KEPLER_NOTE,
  "ss1-gr-newton": SSC_S1_GR_NEWTON_NOTE,
  "ss1-gr-weight": SSC_S1_GR_WEIGHT_NOTE,
  "ss1-gr-freefall": SSC_S1_GR_FREEFALL_NOTE,
  "ss1-gr-escape": SSC_S1_GR_ESCAPE_NOTE,
};

export const SSC_S1_GR_SLUGS = Object.keys(SSC_S1_GR_NOTES);
