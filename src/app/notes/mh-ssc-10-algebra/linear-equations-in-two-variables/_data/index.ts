import type { SubtopicNote } from "@/app/notes/_types";
import { SSC_AL_LE_METHODS_NOTE } from "./methods";
import { SSC_AL_LE_GRAPH_NOTE } from "./graph";
import { SSC_AL_LE_CRAMER_NOTE } from "./cramer";
import { SSC_AL_LE_CONSISTENCY_NOTE } from "./consistency";
import { SSC_AL_LE_REDUCIBLE_NOTE } from "./reducible";
import { SSC_AL_LE_WORD_NOTE } from "./word";

export { SSC_AL_LE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-ssc-10-algebra/linear-equations-in-two-variables/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ssa-le-` here and `ssale-` on concept slugs.
 *
 * 6 pages, one per textbook section, in book order.
 * Order matches `subtopicOrder`.
 */
export const SSC_AL_LE_NOTES: Record<string, SubtopicNote> = {
  "ssa-le-methods": SSC_AL_LE_METHODS_NOTE,
  "ssa-le-graph": SSC_AL_LE_GRAPH_NOTE,
  "ssa-le-cramer": SSC_AL_LE_CRAMER_NOTE,
  "ssa-le-consistency": SSC_AL_LE_CONSISTENCY_NOTE,
  "ssa-le-reducible": SSC_AL_LE_REDUCIBLE_NOTE,
  "ssa-le-word": SSC_AL_LE_WORD_NOTE,
};

export const SSC_AL_LE_SLUGS = Object.keys(SSC_AL_LE_NOTES);
