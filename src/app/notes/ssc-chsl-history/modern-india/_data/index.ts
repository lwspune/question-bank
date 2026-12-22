import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_HMO_CONQUEST_NOTE } from "./conquest";
import { CHSL_HMO_REVOLTS_NOTE } from "./revolts";
import { CHSL_HMO_FREEDOM_NOTE } from "./freedom";

export { CHSL_MODERN_INDIA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-history/modern-india/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-hmo-` here and `chslhmo-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/modern-india.ts). Order matches `subtopicOrder`.
 */
export const CHSL_MODERN_INDIA_NOTES: Record<string, SubtopicNote> = {
  "chsl-hmo-conquest": CHSL_HMO_CONQUEST_NOTE,
  "chsl-hmo-revolts": CHSL_HMO_REVOLTS_NOTE,
  "chsl-hmo-freedom": CHSL_HMO_FREEDOM_NOTE,
};

export const CHSL_MODERN_INDIA_SLUGS = Object.keys(CHSL_MODERN_INDIA_NOTES);
