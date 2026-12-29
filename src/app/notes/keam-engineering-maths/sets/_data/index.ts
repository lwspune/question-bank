import type { SubtopicNote } from "@/app/notes/_types";
import { KEM_SE_COUNTING_NOTE } from "./counting";
import { KEM_SE_ELEMENTS_NOTE } from "./elements";

export { KEM_SE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-maths/sets/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kem-se-` here and `kemse-` on concept slugs.
 *
 * 2 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEM_SE_NOTES: Record<string, SubtopicNote> = {
  "kem-se-counting": KEM_SE_COUNTING_NOTE,
  "kem-se-elements": KEM_SE_ELEMENTS_NOTE,
};

export const KEM_SE_SLUGS = Object.keys(KEM_SE_NOTES);
