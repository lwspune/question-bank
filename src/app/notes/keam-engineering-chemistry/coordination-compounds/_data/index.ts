import type { SubtopicNote } from "@/app/notes/_types";
import { KEC_CC_NAMING_NOTE } from "./naming";
import { KEC_CC_ISOMERISM_NOTE } from "./isomerism";
import { KEC_CC_BONDING_NOTE } from "./bonding";

export { KEC_CC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-chemistry/coordination-compounds/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kec-cc-` here and `keccc-` on concept slugs.
 *
 * 3 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEC_CC_NOTES: Record<string, SubtopicNote> = {
  "kec-cc-naming": KEC_CC_NAMING_NOTE,
  "kec-cc-isomerism": KEC_CC_ISOMERISM_NOTE,
  "kec-cc-bonding": KEC_CC_BONDING_NOTE,
};

export const KEC_CC_SLUGS = Object.keys(KEC_CC_NOTES);
