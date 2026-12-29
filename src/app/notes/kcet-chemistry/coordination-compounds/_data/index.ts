import type { SubtopicNote } from "@/app/notes/_types";
import { KCC_CC_FORMULA_NOTE } from "./formula";
import { KCC_CC_BONDING_NOTE } from "./bonding";

export { KCC_CC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-chemistry/coordination-compounds/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcc-cc-` here and `kcccc-` on concept slugs.
 *
 * 2 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCC_CC_NOTES: Record<string, SubtopicNote> = {
  "kcc-cc-formula": KCC_CC_FORMULA_NOTE,
  "kcc-cc-bonding": KCC_CC_BONDING_NOTE,
};

export const KCC_CC_SLUGS = Object.keys(KCC_CC_NOTES);
