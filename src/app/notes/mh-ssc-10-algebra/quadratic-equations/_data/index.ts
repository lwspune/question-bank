import type { SubtopicNote } from "@/app/notes/_types";
import { SSC_AL_QE_STANDARD_NOTE } from "./standard";
import { SSC_AL_QE_ROOTS_NOTE } from "./roots";
import { SSC_AL_QE_FACTORISATION_NOTE } from "./factorisation";
import { SSC_AL_QE_FORMULA_NOTE } from "./formula";
import { SSC_AL_QE_NATURE_NOTE } from "./nature";
import { SSC_AL_QE_RELATION_NOTE } from "./relation";
import { SSC_AL_QE_APPLICATIONS_NOTE } from "./applications";

export { SSC_AL_QE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-ssc-10-algebra/quadratic-equations/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ssa-qe-` here and `ssaqe-` on concept slugs.
 *
 * 7 pages, one per textbook section, in book order.
 * Order matches `subtopicOrder`.
 */
export const SSC_AL_QE_NOTES: Record<string, SubtopicNote> = {
  "ssa-qe-standard": SSC_AL_QE_STANDARD_NOTE,
  "ssa-qe-roots": SSC_AL_QE_ROOTS_NOTE,
  "ssa-qe-factorisation": SSC_AL_QE_FACTORISATION_NOTE,
  "ssa-qe-formula": SSC_AL_QE_FORMULA_NOTE,
  "ssa-qe-nature": SSC_AL_QE_NATURE_NOTE,
  "ssa-qe-relation": SSC_AL_QE_RELATION_NOTE,
  "ssa-qe-applications": SSC_AL_QE_APPLICATIONS_NOTE,
};

export const SSC_AL_QE_SLUGS = Object.keys(SSC_AL_QE_NOTES);
