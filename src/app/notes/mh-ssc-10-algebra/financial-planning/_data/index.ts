import type { SubtopicNote } from "@/app/notes/_types";
import { SSC_AL_FP_GST_NOTE } from "./gst";
import { SSC_AL_FP_SAVINGS_NOTE } from "./savings";
import { SSC_AL_FP_SHARES_NOTE } from "./shares";
import { SSC_AL_FP_ASSESSMENT_NOTE } from "./assessment";

export { SSC_AL_FP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-ssc-10-algebra/financial-planning/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ssa-fp-` here and `ssafp-` on concept slugs.
 *
 * 4 pages, one per textbook section, in book order.
 * Order matches `subtopicOrder`.
 */
export const SSC_AL_FP_NOTES: Record<string, SubtopicNote> = {
  "ssa-fp-gst": SSC_AL_FP_GST_NOTE,
  "ssa-fp-savings": SSC_AL_FP_SAVINGS_NOTE,
  "ssa-fp-shares": SSC_AL_FP_SHARES_NOTE,
  "ssa-fp-assessment": SSC_AL_FP_ASSESSMENT_NOTE,
};

export const SSC_AL_FP_SLUGS = Object.keys(SSC_AL_FP_NOTES);
