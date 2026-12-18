import type { SubtopicNote } from "@/app/notes/_types";
import { SSC_AL_AP_CONCEPT_NOTE } from "./concept";
import { SSC_AL_AP_DIFFERENCE_NOTE } from "./difference";
import { SSC_AL_AP_TERM_NOTE } from "./term";
import { SSC_AL_AP_SUM_NOTE } from "./sum";
import { SSC_AL_AP_APPLICATIONS_NOTE } from "./applications";

export { SSC_AL_AP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-ssc-10-algebra/arithmetic-progression/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ssa-ap-` here and `ssaap-` on concept slugs.
 *
 * 5 pages, one per textbook section, in book order.
 * Order matches `subtopicOrder`.
 */
export const SSC_AL_AP_NOTES: Record<string, SubtopicNote> = {
  "ssa-ap-concept": SSC_AL_AP_CONCEPT_NOTE,
  "ssa-ap-difference": SSC_AL_AP_DIFFERENCE_NOTE,
  "ssa-ap-term": SSC_AL_AP_TERM_NOTE,
  "ssa-ap-sum": SSC_AL_AP_SUM_NOTE,
  "ssa-ap-applications": SSC_AL_AP_APPLICATIONS_NOTE,
};

export const SSC_AL_AP_SLUGS = Object.keys(SSC_AL_AP_NOTES);
