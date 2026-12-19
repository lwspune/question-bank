import type { SubtopicNote } from "@/app/notes/_types";
import { HSC_GE_RR_CONCEPT_NOTE } from "./concept";
import { HSC_GE_RR_TYPES_NOTE } from "./types";
import { HSC_GE_RR_INDICATORS_NOTE } from "./indicators";
import { HSC_GE_RR_FACTORS_NOTE } from "./factors";
import { HSC_GE_RR_IMBALANCE_NOTE } from "./imbalance";
import { HSC_GE_RR_STRATEGIES_NOTE } from "./strategies";

export { HSC_GE_RR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-hsc-12-geography/region-and-regional-development/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `hscg-rr-` here and `hscgrr-` on concept slugs.
 *
 * 6 pages, one per textbook section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const HSC_GE_RR_NOTES: Record<string, SubtopicNote> = {
  "hscg-rr-concept": HSC_GE_RR_CONCEPT_NOTE,
  "hscg-rr-types": HSC_GE_RR_TYPES_NOTE,
  "hscg-rr-indicators": HSC_GE_RR_INDICATORS_NOTE,
  "hscg-rr-factors": HSC_GE_RR_FACTORS_NOTE,
  "hscg-rr-imbalance": HSC_GE_RR_IMBALANCE_NOTE,
  "hscg-rr-strategies": HSC_GE_RR_STRATEGIES_NOTE,
};

export const HSC_GE_RR_SLUGS = Object.keys(HSC_GE_RR_NOTES);
