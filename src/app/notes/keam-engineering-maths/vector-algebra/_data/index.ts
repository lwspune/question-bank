import type { SubtopicNote } from "@/app/notes/_types";
import { KEM_VA_POSITION_NOTE } from "./position";
import { KEM_VA_DOT_NOTE } from "./dot";
import { KEM_VA_SUMS_NOTE } from "./sums";
import { KEM_VA_CROSS_NOTE } from "./cross";

export { KEM_VA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-maths/vector-algebra/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kem-va-` here and `kemva-` on concept slugs.
 *
 * 4 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEM_VA_NOTES: Record<string, SubtopicNote> = {
  "kem-va-position": KEM_VA_POSITION_NOTE,
  "kem-va-dot": KEM_VA_DOT_NOTE,
  "kem-va-sums": KEM_VA_SUMS_NOTE,
  "kem-va-cross": KEM_VA_CROSS_NOTE,
};

export const KEM_VA_SLUGS = Object.keys(KEM_VA_NOTES);
