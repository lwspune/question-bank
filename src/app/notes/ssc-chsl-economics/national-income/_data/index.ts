import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_XNI_INCOME_NOTE } from "./income";
import { CHSL_XNI_INDUSTRY_NOTE } from "./industry";
import { CHSL_XNI_INDICES_NOTE } from "./indices";

export { CHSL_NATIONAL_INCOME_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-economics/national-income/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-xni-` here and `chslxni-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/national-income.ts). Order matches `subtopicOrder`.
 */
export const CHSL_NATIONAL_INCOME_NOTES: Record<string, SubtopicNote> = {
  "chsl-xni-income": CHSL_XNI_INCOME_NOTE,
  "chsl-xni-industry": CHSL_XNI_INDUSTRY_NOTE,
  "chsl-xni-indices": CHSL_XNI_INDICES_NOTE,
};

export const CHSL_NATIONAL_INCOME_SLUGS = Object.keys(CHSL_NATIONAL_INCOME_NOTES);
